import os

pages = [
    ('about-us.html', 'About Us - Pickup Global Paints Pvt. Ltd.'),
    ('paints.html', 'Paints & Wall Coating Catalog - Pickup Global Paints'),
    ('wallpapers.html', 'Designer Wallpapers - Pickup Global Paints'),
    ('textures.html', 'Wall Textures - Pickup Global Paints'),
    ('waterproofing.html', 'Waterproofing Solutions - Pickup Global Paints'),
    ('sleek-kitchen.html', 'Sleek Kitchen Solutions - Pickup Global Paints'),
    ('interior-solutions.html', 'Interior Solutions - Pickup Global Paints'),
    ('wood-steel-furniture.html', 'Wood & Steel Furniture - Pickup Global Paints'),
    ('interior-design-accessories-supply.html', 'Interior Design Accessories Supply - Pickup Global Paints'),
    ('bathroom-design-execution.html', 'Bathroom Design & Execution - Pickup Global Paints'),
    ('gallery.html', 'Project Gallery - Pickup Global Paints'),
    ('contact.html', 'Contact Us - Pickup Global Paints Pvt. Ltd.'),
    ('all-colours.html', 'All Colours & Shade Cards - Pickup Global Paints'),
    ('red.html', 'Red Colours - Pickup Global Paints'),
    ('orange.html', 'Orange Colours - Pickup Global Paints'),
    ('yellow.html', 'Yellow Colours - Pickup Global Paints'),
    ('green.html', 'Green Colours - Pickup Global Paints'),
    ('blue.html', 'Blue Colours - Pickup Global Paints'),
    ('violet.html', 'Violet Colours - Pickup Global Paints'),
    ('beige.html', 'Beige Colours - Pickup Global Paints'),
    ('neutral.html', 'Neutral Colours - Pickup Global Paints'),
    ('white.html', 'White Colours - Pickup Global Paints'),
    ('pink.html', 'Pink Colours - Pickup Global Paints'),
    ('purple.html', 'Purple Colours - Pickup Global Paints'),
    ('lilac.html', 'Lilac Colours - Pickup Global Paints'),
    ('peach.html', 'Peach Colours - Pickup Global Paints'),
    ('cream.html', 'Cream Colours - Pickup Global Paints'),
    ('grey.html', 'Grey Colours - Pickup Global Paints'),
    ('gold.html', 'Gold Colours - Pickup Global Paints'),
    ('brown.html', 'Brown Colours - Pickup Global Paints')
]

template = '''<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title}</title>
  <meta name="description" content="Pickup Global Paints Pvt. Ltd. - {title}. PAINT SAHI MILEGA YAHI.">
  <link rel="icon" href="Images/Home/Head-logo1-100x100.png" type="image/png">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- FontAwesome Icons CDN -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  
  <!-- Custom CSS -->
  <link rel="stylesheet" href="style.css">
</head>
<body class="bg-white antialiased selection:bg-purple-900 selection:text-white">

  <!-- Shared Header -->
  <div id="header-container"></div>

  <!-- Main Content Body -->
  <main id="main-content">
    <!-- Rendered dynamically by app.js -->
  </main>

  <!-- Shared Footer -->
  <div id="footer-container"></div>

  <!-- Single Source of Truth Scripts -->
  <script src="content.js"></script>
  <script src="app.js"></script>

</body>
</html>'''

for fname, title in pages:
    filepath = os.path.join('.', fname)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(template.format(title=title))
    print(f'Created {fname}')
