Add-Type -AssemblyName System.Drawing

$assetDir = Join-Path (Split-Path $PSScriptRoot -Parent) "assets"
New-Item -ItemType Directory -Path $assetDir -Force | Out-Null

$palettes = @(
  @{ Name = "laptop-balanced.png"; Background = "#E8EFEA"; Surface = "#294238"; Screen = "#D9FF39"; Accent = "#FFFFFF" },
  @{ Name = "laptop-light.png"; Background = "#EDF0F2"; Surface = "#D5DBDE"; Screen = "#CDE9FF"; Accent = "#12231C" },
  @{ Name = "laptop-power.png"; Background = "#202825"; Surface = "#111715"; Screen = "#D9FF39"; Accent = "#F7F8F3" }
)

foreach ($palette in $palettes) {
  $bitmap = [System.Drawing.Bitmap]::new(760, 480)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.Clear([System.Drawing.ColorTranslator]::FromHtml($palette.Background))

  $gridPen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(24, 18, 35, 28), 1)
  for ($x = 0; $x -lt 760; $x += 40) { $graphics.DrawLine($gridPen, $x, 0, $x, 480) }
  for ($y = 0; $y -lt 480; $y += 40) { $graphics.DrawLine($gridPen, 0, $y, 760, $y) }

  $shadowBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(38, 0, 0, 0))
  $graphics.FillEllipse($shadowBrush, 116, 371, 528, 54)

  $surfaceBrush = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml($palette.Surface))
  $screenBrush = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml($palette.Screen))
  $accentPen = [System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml($palette.Accent), 9)
  $edgePen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(180, 18, 35, 28), 7)

  $graphics.FillRectangle($surfaceBrush, 174, 77, 412, 277)
  $graphics.DrawRectangle($edgePen, 174, 77, 412, 277)
  $graphics.FillRectangle($screenBrush, 196, 100, 368, 229)
  $graphics.DrawLine($accentPen, 232, 149, 412, 149)
  $graphics.DrawLine($accentPen, 232, 187, 498, 187)
  $graphics.DrawLine($accentPen, 232, 225, 458, 225)
  $graphics.DrawLine($accentPen, 232, 263, 382, 263)

  $basePoints = [System.Drawing.Point[]]@(
    [System.Drawing.Point]::new(145, 352),
    [System.Drawing.Point]::new(615, 352),
    [System.Drawing.Point]::new(681, 397),
    [System.Drawing.Point]::new(79, 397)
  )
  $graphics.FillPolygon($surfaceBrush, $basePoints)
  $graphics.DrawPolygon($edgePen, $basePoints)
  $graphics.DrawLine($accentPen, 319, 375, 441, 375)

  $graphics.Dispose()
  $bitmap.Save((Join-Path $assetDir $palette.Name), [System.Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
}
