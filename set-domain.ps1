# Usage : .\set-domain.ps1 https://www.mondomaine.com
param([Parameter(Mandatory=$true)][string]$Url)
$Url = $Url.TrimEnd('/')
foreach ($f in 'index.html','en/index.html','robots.txt','sitemap.xml') {
  $p = Join-Path $PSScriptRoot $f
  $t = [IO.File]::ReadAllText($p, [Text.Encoding]::UTF8)
  [IO.File]::WriteAllText($p, $t.Replace('__SITE_URL__', $Url), (New-Object Text.UTF8Encoding $false))
}
Write-Host "Domaine applique : $Url"
