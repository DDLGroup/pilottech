import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def create_logo():
    width = 1200
    height = 400
    img = Image.new("RGBA", (width, height), (0, 0, 0, 0))

    # Base background glow
    glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    
    # Draw glowing orbs behind logo icon
    for r in range(120, 0, -5):
        alpha = int(35 * (1 - r / 120))
        glow_draw.ellipse([80 - r, 200 - r, 80 + r, 200 + r], fill=(0, 240, 255, alpha))
        glow_draw.ellipse([200 - r, 200 - r, 200 + r, 200 + r], fill=(138, 43, 226, alpha))
        glow_draw.ellipse([140 - r, 200 - r, 140 + r, 200 + r], fill=(255, 0, 127, alpha))
    
    glow = glow.filter(ImageFilter.GaussianBlur(15))
    img = Image.alpha_composite(img, glow)
    draw = ImageDraw.Draw(img)

    # 3D Icon: Futuristic Display Panel + Pilot Wing / Laser Beam
    center_x, center_y = 150, 200
    size = 90
    
    points_outer = [
        (center_x, center_y - size),
        (center_x + size * 0.9, center_y - size * 0.4),
        (center_x + size * 0.9, center_y + size * 0.4),
        (center_x, center_y + size),
        (center_x - size * 0.9, center_y + size * 0.4),
        (center_x - size * 0.9, center_y - size * 0.4)
    ]
    
    # Shadow/3D offset layer
    offset_outer = [(x + 4, y + 6) for x, y in points_outer]
    draw.polygon(offset_outer, fill=(10, 15, 35, 180))
    
    # Gradient-like multilayer shield
    for i in range(12):
        s = size - i * 1.5
        p = [
            (center_x, center_y - s),
            (center_x + s * 0.9, center_y - s * 0.4),
            (center_x + s * 0.9, center_y + s * 0.4),
            (center_x, center_y + s),
            (center_x - s * 0.9, center_y + s * 0.4),
            (center_x - s * 0.9, center_y - s * 0.4)
        ]
        ratio = i / 12.0
        r = int(0 * (1 - ratio) + 138 * ratio)
        g = int(240 * (1 - ratio) + 43 * ratio)
        b = int(255 * (1 - ratio) + 226 * ratio)
        draw.polygon(p, fill=(18, 22, 48, 255), outline=(r, g, b, 240), width=2)

    # Draw Tech Grid / Display Lines inside the shield
    for line_y in range(center_y - 45, center_y + 50, 15):
        draw.line([(center_x - 45, line_y), (center_x + 45, line_y)], fill=(0, 240, 255, 60), width=1)
    for line_x in range(center_x - 40, center_x + 45, 15):
        draw.line([(line_x, center_y - 45), (line_x, center_y + 45)], fill=(138, 43, 226, 60), width=1)

    # Stylized 'P' & Laser Beam / Screen Pixel motif
    draw.rounded_rectangle([center_x - 30, center_y - 50, center_x - 14, center_y + 50], radius=5, fill=(0, 240, 255, 255))
    draw.pieslice([center_x - 30, center_y - 52, center_x + 35, center_y + 12], -90, 90, fill=(255, 0, 128, 255))
    draw.pieslice([center_x - 14, center_y - 36, center_x + 19, center_y - 4], -90, 90, fill=(18, 22, 48, 255))

    # Glowing Laser / Signal Arc
    draw.arc([center_x - 48, center_y - 48, center_x + 48, center_y + 48], start=30, end=150, fill=(0, 255, 170, 255), width=4)
    draw.ellipse([center_x + 25, center_y + 25, center_x + 37, center_y + 37], fill=(0, 255, 170, 255), outline=(255, 255, 255, 255), width=2)

    # Load standard fonts or fallback
    try:
        font_title = ImageFont.truetype("arialbd.ttf", 86)
        font_tech = ImageFont.truetype("arialbd.ttf", 86)
        font_sub = ImageFont.truetype("arial.ttf", 26)
        font_badge = ImageFont.truetype("arialbd.ttf", 20)
    except:
        font_title = ImageFont.load_default()
        font_tech = ImageFont.load_default()
        font_sub = ImageFont.load_default()
        font_badge = ImageFont.load_default()

    # Draw Brand Text: "PILOT" in 3D Cyan-White, "TECH" in Electric Magenta-Violet
    text_x = 280
    title_y = 120

    # 3D shadow for text
    for d in range(4, 0, -1):
        draw.text((text_x + d, title_y + d), "PILOT", font=font_title, fill=(5, 10, 25, 200))
        pilot_len = draw.textlength("PILOT ", font=font_title)
        draw.text((text_x + pilot_len + d, title_y + d), "TECH", font=font_tech, fill=(5, 10, 25, 200))

    # Front text
    draw.text((text_x, title_y), "PILOT", font=font_title, fill=(255, 255, 255, 255))
    pilot_len = draw.textlength("PILOT ", font=font_title)
    draw.text((text_x + pilot_len, title_y), "TECH", font=font_tech, fill=(0, 240, 255, 255))

    # Glowing decorative accent bar
    bar_start_x = text_x
    bar_end_x = 1080
    bar_y = title_y + 98
    
    # 3D gradient line
    for i in range(bar_start_x, bar_end_x):
        r = (i - bar_start_x) / (bar_end_x - bar_start_x)
        red = int(0 * (1 - r) + 255 * r)
        green = int(240 * (1 - r) + 0 * r)
        blue = int(255 * (1 - r) + 128 * r)
        draw.line([(i, bar_y), (i, bar_y + 3)], fill=(red, green, blue, 240))

    # Subtitle text
    sub_text = "ADVANCED TECHNOLOGY & ELECTRONICS  •  OFFICIAL PORTAL"
    draw.text((text_x + 2, bar_y + 16), sub_text, font=font_sub, fill=(180, 205, 240, 240))

    # Badge: "PILOTTECH.IN"
    badge_x = bar_end_x - 170
    badge_y = title_y + 12
    draw.rounded_rectangle([badge_x, badge_y, badge_x + 160, badge_y + 36], radius=8, fill=(0, 240, 255, 30), outline=(0, 240, 255, 200), width=2)
    draw.text((badge_x + 14, badge_y + 8), "pilottech.in", font=font_badge, fill=(0, 240, 255, 255))

    # Save PNG
    img.save("e:/999RS CLIENT WEBSITE/pilottech.in/logo.png", "PNG")
    print("logo.png created successfully!")

    # Also create a square icon version for favicon
    icon_size = 512
    icon = Image.new("RGBA", (icon_size, icon_size), (10, 14, 30, 255))
    icon_draw = ImageDraw.Draw(icon)
    
    # Gradient circle background
    for r in range(240, 0, -1):
        alpha = int(255)
        ratio = r / 240.0
        cr = int(14 + 40 * (1 - ratio))
        cg = int(20 + 20 * (1 - ratio))
        cb = int(45 + 90 * (1 - ratio))
        icon_draw.ellipse([256 - r, 256 - r, 256 + r, 256 + r], fill=(cr, cg, cb, alpha))
        
    # Glow ring
    icon_draw.ellipse([256 - 220, 256 - 220, 256 + 220, 256 + 220], outline=(0, 240, 255, 180), width=6)
    icon_draw.ellipse([256 - 205, 256 - 205, 256 + 205, 256 + 205], outline=(255, 0, 128, 140), width=3)
    
    cx, cy = 256, 256
    s = 140
    points = [
        (cx, cy - s),
        (cx + s * 0.9, cy - s * 0.4),
        (cx + s * 0.9, cy + s * 0.4),
        (cx, cy + s),
        (cx - s * 0.9, cy + s * 0.4),
        (cx - s * 0.9, cy - s * 0.4)
    ]
    icon_draw.polygon(points, fill=(18, 24, 52, 255), outline=(0, 240, 255, 255), width=5)
    
    icon_draw.rounded_rectangle([cx - 48, cy - 80, cx - 22, cy + 80], radius=8, fill=(0, 240, 255, 255))
    icon_draw.pieslice([cx - 48, cy - 85, cx + 55, cy + 20], -90, 90, fill=(255, 0, 128, 255))
    icon_draw.pieslice([cx - 22, cy - 60, cx + 28, cy - 5], -90, 90, fill=(18, 24, 52, 255))
    icon_draw.ellipse([cx + 35, cy + 40, cx + 55, cy + 60], fill=(0, 255, 170, 255), outline=(255, 255, 255, 255), width=3)
    
    icon.save("e:/999RS CLIENT WEBSITE/pilottech.in/favicon.png", "PNG")
    print("favicon.png created successfully!")

if __name__ == "__main__":
    create_logo()
