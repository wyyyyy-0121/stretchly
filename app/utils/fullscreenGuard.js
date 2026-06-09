import { screen } from 'electron'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import log from 'electron-log/main.js'

const asyncExecFile = promisify(execFile)

class FullscreenGuard {
  constructor (settings) {
    this.settings = settings
    this._lastErrorKey = null
  }

  get enabled () {
    return this.settings.get('pauseForFullscreenApps')
  }

  async isFullscreenAppActive () {
    if (!this.enabled) return false

    try {
      if (process.platform === 'win32') {
        return await this._isFullscreenAppActiveWindows()
      }

      if (process.platform === 'darwin') {
        return await this._isFullscreenAppActiveMac()
      }

      return await this._isFullscreenAppActiveLinux()
    } catch (error) {
      this._logErrorOnce(error)
      return false
    }
  }

  async _isFullscreenAppActiveWindows () {
    const script = `
Add-Type @"
using System;
using System.Runtime.InteropServices;
public class Win32 {
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr hWnd, out RECT rect);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
}
public struct RECT { public int Left; public int Top; public int Right; public int Bottom; }
"@
$h = [Win32]::GetForegroundWindow()
if ($h -eq [IntPtr]::Zero -or -not [Win32]::IsWindowVisible($h)) { "0"; exit }
$r = New-Object RECT
[void][Win32]::GetWindowRect($h, [ref]$r)
$width = $r.Right - $r.Left
$height = $r.Bottom - $r.Top
$screen = [System.Windows.Forms.Screen]::FromHandle($h).Bounds
if ([Math]::Abs($r.Left - $screen.Left) -le 2 -and [Math]::Abs($r.Top - $screen.Top) -le 2 -and [Math]::Abs($width - $screen.Width) -le 2 -and [Math]::Abs($height - $screen.Height) -le 2) { "1" } else { "0" }
`
    const { stdout } = await asyncExecFile('powershell.exe', [
      '-NoProfile',
      '-NonInteractive',
      '-Command',
      `Add-Type -AssemblyName System.Windows.Forms; ${script}`
    ], { windowsHide: true, timeout: 2000 })
    return stdout.trim() === '1'
  }

  async _isFullscreenAppActiveMac () {
    const script = `
tell application "System Events"
  set frontProcess to first application process whose frontmost is true
  try
    set frontWindow to first window of frontProcess
    set p to position of frontWindow
    set s to size of frontWindow
    return (item 1 of p as text) & "," & (item 2 of p as text) & "," & (item 1 of s as text) & "," & (item 2 of s as text)
  on error
    return ""
  end try
end tell
`
    const { stdout } = await asyncExecFile('osascript', ['-e', script], { timeout: 2000 })
    return this._matchesAnyDisplayBounds(stdout.trim())
  }

  async _isFullscreenAppActiveLinux () {
    const desktop = process.env.XDG_CURRENT_DESKTOP || ''
    if (process.env.XDG_SESSION_TYPE === 'wayland' && !desktop.toLowerCase().includes('x11')) {
      return false
    }

    const { stdout } = await asyncExecFile('sh', [
      '-c',
      'command -v xdotool >/dev/null 2>&1 && xdotool getactivewindow getwindowgeometry --shell || true'
    ], { timeout: 2000 })
    const values = Object.fromEntries(stdout
      .split('\n')
      .map(line => line.split('='))
      .filter(parts => parts.length === 2))

    if (!values.X || !values.Y || !values.WIDTH || !values.HEIGHT) {
      return false
    }

    return this._matchesAnyDisplayBounds(`${values.X},${values.Y},${values.WIDTH},${values.HEIGHT}`)
  }

  _matchesAnyDisplayBounds (geometry) {
    const [x, y, width, height] = geometry.split(',').map(value => Number.parseInt(value, 10))
    if ([x, y, width, height].some(value => !Number.isFinite(value))) return false

    return screen.getAllDisplays().some(display => {
      const bounds = display.bounds
      return Math.abs(x - bounds.x) <= 2 &&
        Math.abs(y - bounds.y) <= 2 &&
        Math.abs(width - bounds.width) <= 2 &&
        Math.abs(height - bounds.height) <= 2
    })
  }

  _logErrorOnce (error) {
    const errorKey = error.code || error.message
    if (this._lastErrorKey === errorKey) return
    this._lastErrorKey = errorKey
    log.warn('Stretchly: fullscreen app guard failed, allowing break window:', error)
  }
}

export default FullscreenGuard
