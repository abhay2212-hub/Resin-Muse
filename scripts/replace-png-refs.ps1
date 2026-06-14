Get-ChildItem -Path src -Recurse -Filter "*.tsx" | ForEach-Object {
  $f = $_.FullName
  $c = [System.IO.File]::ReadAllText($f)
  $u = $c -replace '(/(?:assets|as1)/[^''"`]+)\.png', '$1.webp'
  if ($u -ne $c) {
    [System.IO.File]::WriteAllText($f, $u)
    Write-Host "Updated: $($_.Name)"
  }
}
