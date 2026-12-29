$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$runtimeDirectory = Join-Path $projectRoot '.runtime'
$serverProcess = $null
$startedServer = $false

try {
    $nodeCommand = Get-Command node -ErrorAction SilentlyContinue
    if (-not $nodeCommand) { throw 'Necesitas instalar Node.js para crear un enlace. Para ver la web en tu computador puedes abrir index.html directamente.' }
    $tunnelBinary = Join-Path $projectRoot 'herramientas\cloudflared.exe'
    if (-not (Test-Path -LiteralPath $tunnelBinary)) { throw 'No se encuentra herramientas\cloudflared.exe. Conserva completa la carpeta del proyecto.' }
    $localUrl = 'http://127.0.0.1:4180'
    $response = $null
    try { $response = Invoke-WebRequest -Uri $localUrl -UseBasicParsing -TimeoutSec 2 } catch {}
    if ($response -and $response.Headers['X-Story-Project'] -ne 'mi-historia-legado') { throw 'El puerto 4180 lo usa otra aplicacion. Cierrala antes de compartir esta web.' }
    if (-not $response) {
        New-Item -ItemType Directory -Path $runtimeDirectory -Force | Out-Null
        $serverArguments = '"' + (Join-Path $projectRoot 'serve.cjs') + '"'
        $serverProcess = Start-Process -FilePath $nodeCommand.Source -ArgumentList $serverArguments -WorkingDirectory $projectRoot -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $runtimeDirectory 'server.log') -RedirectStandardError (Join-Path $runtimeDirectory 'server-error.log')
        $startedServer = $true
        for ($attempt = 0; $attempt -lt 30; $attempt++) {
            try { $response = Invoke-WebRequest -Uri $localUrl -UseBasicParsing -TimeoutSec 1 } catch {}
            if ($response -and $response.Headers['X-Story-Project'] -eq 'mi-historia-legado') { break }
            if ($serverProcess.HasExited) { throw 'No se pudo iniciar el servidor. Revisa .runtime\server-error.log.' }
            Start-Sleep -Milliseconds 250
        }
        if (-not $response -or $response.Headers['X-Story-Project'] -ne 'mi-historia-legado') { throw 'El servidor local no esta listo. Revisa .runtime\server-error.log.' }
    }
    Write-Host ''
    Write-Host 'MI HISTORIA, NUESTRO LEGADO' -ForegroundColor Yellow
    Write-Host 'Espera la direccion https://...trycloudflare.com y copiala para enviarla.'
    Write-Host 'Manten esta ventana abierta y el computador encendido.'
    Write-Host 'Para cerrar el enlace, pulsa Ctrl+C o cierra esta ventana.'
    Write-Host ''
    & $tunnelBinary tunnel --url $localUrl --no-autoupdate
} catch {
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
} finally {
    if ($startedServer -and $serverProcess -and -not $serverProcess.HasExited) {
        Stop-Process -Id $serverProcess.Id -ErrorAction SilentlyContinue
    }
}
