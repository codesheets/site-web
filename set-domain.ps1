# Usage : .\set-domain.ps1 https://www.mondomaine.com
# Remplace l'adresse du site dans les balises SEO (canonical, hreflang, og, JSON-LD), robots.txt et sitemap.xml.
# L'adresse en place est gardee dans site-url.txt : le script peut etre relance pour changer de domaine.
param([Parameter(Mandatory=$true)][string]$Url)
$Url = $Url.TrimEnd('/')
$state = Join-Path $PSScriptRoot 'site-url.txt'
$old = '__SITE_URL__'
if (Test-Path $state) { $old = ([IO.File]::ReadAllText($state, [Text.Encoding]::UTF8)).Trim() }
foreach ($f in 'index.html','en/index.html','credits.html','robots.txt','sitemap.xml') {
  $p = Join-Path $PSScriptRoot $f
  $t = [IO.File]::ReadAllText($p, [Text.Encoding]::UTF8)
  [IO.File]::WriteAllText($p, $t.Replace($old, $Url), (New-Object Text.UTF8Encoding $false))
}
[IO.File]::WriteAllText($state, $Url, (New-Object Text.UTF8Encoding $false))
Write-Host "Adresse appliquee : $Url (avant : $old)"
