#!/usr/bin/env python3
"""
CarpenterBullet Executive PDF Generator
Generates a publication-grade, multi-page vector PDF blueprint:
"CarpenterBullet — India's #1 Carpentry Startup Blueprint"
Validating online customer orders and scaling to Pan-India market dominance.
"""

import os
import sys

# Standard Type 1 Helvetica character widths (1/1000 of an em)
HELVETICA_WIDTHS = {
    ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191,
    '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
    '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
    '8': 556, '9': 556, ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556,
    '@': 1015, 'A': 667, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778,
    'H': 722, 'I': 278, 'J': 500, 'K': 667, 'L': 556, 'M': 833, 'N': 722, 'O': 778,
    'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944,
    'X': 667, 'Y': 667, 'Z': 611, '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556,
    '`': 333, 'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556, 'f': 278, 'g': 556,
    'h': 556, 'i': 222, 'j': 222, 'k': 500, 'l': 222, 'm': 833, 'n': 556, 'o': 556,
    'p': 556, 'q': 556, 'r': 333, 's': 500, 't': 278, 'u': 556, 'v': 500, 'w': 722,
    'x': 500, 'y': 500, 'z': 500, '{': 334, '|': 260, '}': 334, '~': 584
}

def get_text_width(text, font_size, is_bold=False):
    total = 0
    mult = 1.06 if is_bold else 1.0
    for char in text:
        w = HELVETICA_WIDTHS.get(char, 556) * mult
        total += (w / 1000.0) * font_size
    return total

def escape_pdf_text(text):
    text = text.replace('\\', '\\\\')
    text = text.replace('(', '\\(')
    text = text.replace(')', '\\)')
    # Clean non-ASCII for pure PDF Type1 fonts
    clean = []
    for c in text:
        if ord(c) < 128:
            clean.append(c)
        elif c in ['—', '–', '-']:
            clean.append('-')
        elif c in ['“', '”', '"']:
            clean.append('"')
        elif c in ['‘', '’', "'"]:
            clean.append("'")
        elif c == '₹':
            clean.append('Rs.')
        elif c == '★':
            clean.append('*')
        elif c == '•':
            clean.append('*')
        else:
            clean.append(' ')
    return "".join(clean)

class PDFDocument:
    def __init__(self):
        self.page_width = 595.28  # A4 width in pt
        self.page_height = 841.89 # A4 height in pt
        self.margin_left = 42.0
        self.margin_right = 42.0
        self.printable_width = self.page_width - self.margin_left - self.margin_right
        self.top_margin = 50.0
        self.bottom_margin = 50.0
        
        self.pages = [] # List of stream byte arrays
        self.current_stream = []
        self.cursor_y = self.page_height - self.top_margin
        
    def start_new_page(self):
        if self.current_stream:
            self.pages.append("".join(self.current_stream))
        self.current_stream = []
        self.cursor_y = self.page_height - self.top_margin
        
    def check_space(self, needed_pt):
        if self.cursor_y - needed_pt < self.bottom_margin:
            self.start_new_page()
            
    def rect(self, x, y, w, h, fill_rgb=None, stroke_rgb=None, line_width=1.0):
        s = []
        if fill_rgb:
            s.append(f"{fill_rgb[0]:.3f} {fill_rgb[1]:.3f} {fill_rgb[2]:.3f} rg\n")
        if stroke_rgb:
            s.append(f"{stroke_rgb[0]:.3f} {stroke_rgb[1]:.3f} {stroke_rgb[2]:.3f} RG\n")
            s.append(f"{line_width:.2f} w\n")
        s.append(f"{x:.2f} {y:.2f} {w:.2f} {h:.2f} re\n")
        if fill_rgb and stroke_rgb:
            s.append("B\n")
        elif fill_rgb:
            s.append("f\n")
        elif stroke_rgb:
            s.append("S\n")
        self.current_stream.append("".join(s))

    def line(self, x1, y1, x2, y2, stroke_rgb=(0.8, 0.8, 0.8), line_width=1.0):
        self.current_stream.append(
            f"{stroke_rgb[0]:.3f} {stroke_rgb[1]:.3f} {stroke_rgb[2]:.3f} RG\n"
            f"{line_width:.2f} w\n"
            f"{x1:.2f} {y1:.2f} m {x2:.2f} {y2:.2f} l S\n"
        )

    def draw_text(self, text, x, y, font="F1", size=10, rgb=(0.1, 0.1, 0.1)):
        escaped = escape_pdf_text(text)
        self.current_stream.append(
            f"BT\n"
            f"/{font} {size:.2f} Tf\n"
            f"{rgb[0]:.3f} {rgb[1]:.3f} {rgb[2]:.3f} rg\n"
            f"{x:.2f} {y:.2f} Td\n"
            f"({escaped}) Tj\n"
            f"ET\n"
        )

    def add_heading1(self, text, badge=None):
        self.check_space(55)
        self.cursor_y -= 14
        
        # Accent bar
        self.rect(self.margin_left, self.cursor_y - 2, 4, 20, fill_rgb=(0.85, 0.45, 0.05)) # Amber-600
        
        title_x = self.margin_left + 12
        self.draw_text(text, title_x, self.cursor_y + 1, font="F2", size=15, rgb=(0.06, 0.09, 0.16)) # Slate-900
        
        if badge:
            w_badge = get_text_width(badge, 8, is_bold=True) + 14
            badge_x = self.margin_left + self.printable_width - w_badge
            self.rect(badge_x, self.cursor_y, w_badge, 16, fill_rgb=(0.02, 0.58, 0.41)) # Emerald green
            self.draw_text(badge, badge_x + 7, self.cursor_y + 4, font="F2", size=7.5, rgb=(1, 1, 1))
            
        self.cursor_y -= 10
        self.line(self.margin_left, self.cursor_y, self.margin_left + self.printable_width, self.cursor_y, stroke_rgb=(0.88, 0.90, 0.94), line_width=1)
        self.cursor_y -= 14

    def add_heading2(self, text):
        self.check_space(35)
        self.cursor_y -= 8
        self.draw_text(text, self.margin_left, self.cursor_y, font="F2", size=11.5, rgb=(0.12, 0.18, 0.28))
        self.cursor_y -= 14

    def add_paragraph(self, text, font="F1", size=9.2, line_height=13.2, rgb=(0.20, 0.25, 0.33), max_width=None):
        if max_width is None:
            max_width = self.printable_width
            
        words = text.split(" ")
        lines = []
        cur_line = []
        is_bold = (font == "F2")
        
        for w in words:
            test_line = " ".join(cur_line + [w])
            if get_text_width(test_line, size, is_bold) <= max_width:
                cur_line.append(w)
            else:
                if cur_line:
                    lines.append(" ".join(cur_line))
                cur_line = [w]
        if cur_line:
            lines.append(" ".join(cur_line))
            
        for l in lines:
            self.check_space(line_height + 2)
            self.draw_text(l, self.margin_left, self.cursor_y, font=font, size=size, rgb=rgb)
            self.cursor_y -= line_height
            
        self.cursor_y -= 4

    def add_callout(self, title, items, fill_rgb=(0.95, 0.97, 1.0), border_rgb=(0.2, 0.45, 0.8), icon_badge="BREAKTHROUGH"):
        # Calculate needed height
        line_count = len(items) + 2
        box_h = (line_count * 14) + 26
        self.check_space(box_h + 10)
        
        box_y = self.cursor_y - box_h
        self.rect(self.margin_left, box_y, self.printable_width, box_h, fill_rgb=fill_rgb, stroke_rgb=border_rgb, line_width=1.2)
        
        # Badge
        badge_w = get_text_width(icon_badge, 7.5, is_bold=True) + 12
        self.rect(self.margin_left + 12, box_y + box_h - 10, badge_w, 14, fill_rgb=border_rgb)
        self.draw_text(icon_badge, self.margin_left + 18, box_y + box_h - 7, font="F2", size=7.5, rgb=(1, 1, 1))
        
        # Title
        self.draw_text(title, self.margin_left + 18 + badge_w, box_y + box_h - 8, font="F2", size=10.5, rgb=(0.08, 0.15, 0.3))
        
        # Items
        cur_y = box_y + box_h - 26
        for itm in items:
            self.rect(self.margin_left + 14, cur_y + 2, 4, 4, fill_rgb=border_rgb)
            self.draw_text(itm, self.margin_left + 24, cur_y, font="F1", size=8.8, rgb=(0.15, 0.22, 0.35))
            cur_y -= 13.5
            
        self.cursor_y = box_y - 12

    def add_stat_grid(self, stats):
        # stats is list of 4 tuples: (value, label, subtext, color_rgb)
        box_h = 58
        self.check_space(box_h + 12)
        
        col_w = (self.printable_width - (len(stats) - 1) * 8) / len(stats)
        card_y = self.cursor_y - box_h
        
        for idx, (val, lbl, sub, c_rgb) in enumerate(stats):
            x = self.margin_left + idx * (col_w + 8)
            # Card background
            self.rect(x, card_y, col_w, box_h, fill_rgb=(0.97, 0.98, 0.99), stroke_rgb=(0.88, 0.90, 0.94), line_width=1.0)
            # Top accent line
            self.rect(x, card_y + box_h - 3, col_w, 3, fill_rgb=c_rgb)
            
            # Value
            self.draw_text(val, x + 10, card_y + box_h - 20, font="F2", size=14, rgb=c_rgb)
            # Label
            self.draw_text(lbl, x + 10, card_y + box_h - 34, font="F2", size=8.5, rgb=(0.12, 0.18, 0.28))
            # Subtext
            self.draw_text(sub, x + 10, card_y + box_h - 48, font="F1", size=7.2, rgb=(0.45, 0.52, 0.62))
            
        self.cursor_y = card_y - 14

    def add_table(self, headers, rows, col_widths):
        # headers: list of str
        # rows: list of list of str
        # col_widths: list of float ratios (must sum to 1.0)
        row_h = 19
        total_h = (len(rows) + 1) * row_h
        self.check_space(total_h + 10)
        
        table_y = self.cursor_y - total_h
        actual_widths = [self.printable_width * r for r in col_widths]
        
        # Header background
        header_y = self.cursor_y - row_h
        self.rect(self.margin_left, header_y, self.printable_width, row_h, fill_rgb=(0.10, 0.15, 0.24)) # Dark Slate
        
        cur_x = self.margin_left
        for h_text, w in zip(headers, actual_widths):
            self.draw_text(h_text, cur_x + 8, header_y + 5, font="F2", size=8.2, rgb=(1, 1, 1))
            cur_x += w
            
        # Rows
        cur_row_y = header_y - row_h
        for r_idx, row in enumerate(rows):
            bg = (0.98, 0.99, 1.0) if r_idx % 2 == 0 else (1.0, 1.0, 1.0)
            self.rect(self.margin_left, cur_row_y, self.printable_width, row_h, fill_rgb=bg, stroke_rgb=(0.88, 0.90, 0.94), line_width=0.7)
            
            cur_x = self.margin_left
            for cell_text, w in zip(row, actual_widths):
                is_bold_cell = (w == actual_widths[0]) or ("CarpenterBullet" in cell_text) or ("85%" in cell_text) or ("Winner" in cell_text)
                font_used = "F2" if is_bold_cell else "F1"
                txt_color = (0.05, 0.50, 0.35) if "CarpenterBullet" in cell_text or "85%" in cell_text else (0.15, 0.20, 0.30)
                self.draw_text(cell_text, cur_x + 8, cur_row_y + 5, font=font_used, size=8.0, rgb=txt_color)
                cur_x += w
            cur_row_y -= row_h
            
        self.cursor_y = table_y - 12

    def add_bullet(self, bold_title, description, bullet_color=(0.85, 0.45, 0.05)):
        self.check_space(24)
        # Bullet square
        self.rect(self.margin_left + 2, self.cursor_y - 1, 4.5, 4.5, fill_rgb=bullet_color)
        
        full_line = f"{bold_title}: {description}"
        # Measure and wrap
        words = full_line.split(" ")
        lines = []
        cur = []
        indent_w = self.printable_width - 16
        
        for w in words:
            t = " ".join(cur + [w])
            if get_text_width(t, 8.8, False) <= indent_w:
                cur.append(w)
            else:
                if cur:
                    lines.append(" ".join(cur))
                cur = [w]
        if cur:
            lines.append(" ".join(cur))
            
        for idx, line in enumerate(lines):
            self.check_space(13)
            # In first line, bold prefix
            if idx == 0 and ": " in line:
                part_bold, part_rest = line.split(": ", 1)
                self.draw_text(part_bold + ":", self.margin_left + 14, self.cursor_y, font="F2", size=8.8, rgb=(0.10, 0.15, 0.25))
                w_bold = get_text_width(part_bold + ": ", 8.8, True)
                self.draw_text(part_rest, self.margin_left + 14 + w_bold, self.cursor_y, font="F1", size=8.8, rgb=(0.25, 0.30, 0.40))
            else:
                self.draw_text(line, self.margin_left + 14, self.cursor_y, font="F1", size=8.8, rgb=(0.25, 0.30, 0.40))
            self.cursor_y -= 12.5
            
        self.cursor_y -= 2

    def finalize(self):
        if self.current_stream:
            self.pages.append("".join(self.current_stream))
            
        total_pages = len(self.pages)
        
        # Post-process every page: inject decorative header and footer with total page count
        final_pages_streams = []
        for p_idx, page_content in enumerate(self.pages):
            p_num = p_idx + 1
            header_footer = []
            
            if p_num == 1:
                # Cover / First page header
                # Draw top brand bar
                header_footer.append(f"0.08 0.12 0.20 rg\n0.00 {self.page_height - 35:.2f} {self.page_width:.2f} 35.00 re f\n")
                header_footer.append(f"0.85 0.45 0.05 rg\n0.00 {self.page_height - 38:.2f} {self.page_width:.2f} 3.00 re f\n")
                header_footer.append(
                    f"BT /F2 10 Tf 1 1 1 rg {self.margin_left:.2f} {self.page_height - 22:.2f} Td (CARPENTERBULLET WOODVERSE | OFFICIAL MASTER BLUEPRINT) Tj ET\n"
                    f"BT /F1 8 Tf 0.8 0.85 0.9 rg {self.page_width - self.margin_right - 180:.2f} {self.page_height - 22:.2f} Td (CONFIDENTIAL & PROPRIETARY 2026) Tj ET\n"
                )
            else:
                # Normal running header
                header_footer.append(
                    f"0.92 0.94 0.96 RG 0.8 w\n"
                    f"{self.margin_left:.2f} {self.page_height - 32:.2f} m {self.page_width - self.margin_right:.2f} {self.page_height - 32:.2f} l S\n"
                    f"BT /F2 8 Tf 0.3 0.35 0.45 rg {self.margin_left:.2f} {self.page_height - 26:.2f} Td (CarpenterBullet - India's #1 Carpentry Startup Blueprint) Tj ET\n"
                    f"BT /F1 7.5 Tf 0.5 0.55 0.65 rg {self.page_width - self.margin_right - 145:.2f} {self.page_height - 26:.2f} Td (Doorstep Woodcraft Network) Tj ET\n"
                )
                
            # Running footer for all pages
            header_footer.append(
                f"0.92 0.94 0.96 RG 0.8 w\n"
                f"{self.margin_left:.2f} 32.00 m {self.page_width - self.margin_right:.2f} 32.00 l S\n"
                f"BT /F1 7.5 Tf 0.4 0.45 0.55 rg {self.margin_left:.2f} 20.00 Td (Founder & Master Craftsman: Alexander Raja | +91 82486 51695 | @business_raja.c) Tj ET\n"
                f"BT /F2 8 Tf 0.2 0.25 0.35 rg {self.page_width - self.margin_right - 70:.2f} 20.00 Td (Page {p_num} of {total_pages}) Tj ET\n"
            )
            
            final_pages_streams.append("".join(header_footer) + page_content)
            
        return self.compile_pdf(final_pages_streams)

    def compile_pdf(self, page_streams):
        # Constructs standard PDF 1.4 binary structure
        body = []
        xref = []
        
        # Header
        header = b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"
        
        # Object 1: Catalog
        # Object 2: Pages
        # Object 3: Font F1 (Helvetica)
        # Object 4: Font F2 (Helvetica-Bold)
        # Object 5: Font F3 (Helvetica-Oblique)
        # Objects 6 .. 5+N: Page objects
        # Objects 6+N .. 5+2N: Content streams
        
        num_pages = len(page_streams)
        page_obj_ids = [6 + i for i in range(num_pages)]
        stream_obj_ids = [6 + num_pages + i for i in range(num_pages)]
        
        objects_data = {}
        
        # 1: Catalog
        objects_data[1] = b"<< /Type /Catalog /Pages 2 0 R >>"
        
        # 2: Pages
        kids_str = " ".join([f"{pid} 0 R" for pid in page_obj_ids])
        objects_data[2] = f"<< /Type /Pages /Kids [{kids_str}] /Count {num_pages} >>".encode('ascii')
        
        # 3, 4, 5: Fonts
        objects_data[3] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"
        objects_data[4] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"
        objects_data[5] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>"
        
        # Page objects
        for idx in range(num_pages):
            p_id = page_obj_ids[idx]
            s_id = stream_obj_ids[idx]
            p_dict = (
                f"<< /Type /Page /Parent 2 0 R "
                f"/MediaBox [0 0 {self.page_width:.2f} {self.page_height:.2f}] "
                f"/Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> "
                f"/Contents {s_id} 0 R >>"
            )
            objects_data[p_id] = p_dict.encode('ascii')
            
        # Content streams
        for idx in range(num_pages):
            s_id = stream_obj_ids[idx]
            s_bytes = page_streams[idx].encode('latin-1')
            s_dict = (
                f"<< /Length {len(s_bytes)} >>\n"
                f"stream\n"
            ).encode('ascii') + s_bytes + b"\nendstream"
            objects_data[s_id] = s_dict
            
        # Assemble file bytes and build xref table
        total_objects = 5 + (2 * num_pages)
        pdf_bytes = bytearray(header)
        
        # xref[0] is dummy
        offsets = [0]
        
        for obj_id in range(1, total_objects + 1):
            offsets.append(len(pdf_bytes))
            data = objects_data[obj_id]
            pdf_bytes.extend(f"{obj_id} 0 obj\n".encode('ascii'))
            pdf_bytes.extend(data)
            pdf_bytes.extend(b"\nendobj\n")
            
        # XRef table
        xref_offset = len(pdf_bytes)
        pdf_bytes.extend(f"xref\n0 {total_objects + 1}\n".encode('ascii'))
        pdf_bytes.extend(b"0000000000 65535 f \n")
        for obj_id in range(1, total_objects + 1):
            pdf_bytes.extend(f"{offsets[obj_id]:010d} 00000 n \n".encode('ascii'))
            
        # Trailer
        trailer = (
            f"trailer\n"
            f"<< /Size {total_objects + 1} /Root 1 0 R >>\n"
            f"startxref\n"
            f"{xref_offset}\n"
            f"%%EOF\n"
        )
        pdf_bytes.extend(trailer.encode('ascii'))
        return bytes(pdf_bytes)

def generate_blueprint():
    doc = PDFDocument()
    
    # =========================================================================
    # PAGE 1: COVER & EXECUTIVE DECLARATION
    # =========================================================================
    doc.cursor_y -= 15
    
    # Hero Title Banner Card
    banner_h = 100
    doc.rect(doc.margin_left, doc.cursor_y - banner_h, doc.printable_width, banner_h, 
             fill_rgb=(0.06, 0.10, 0.18), stroke_rgb=(0.85, 0.45, 0.05), line_width=1.5)
    
    # Sub-badge inside banner
    doc.rect(doc.margin_left + 16, doc.cursor_y - 24, 185, 15, fill_rgb=(0.85, 0.45, 0.05))
    doc.draw_text("INDIA'S #1 CARPENTRY ENTERPRISE", doc.margin_left + 22, doc.cursor_y - 21, font="F2", size=7.8, rgb=(1, 1, 1))
    
    # Main Headline
    doc.draw_text("CARPENTERBULLET (WOODVERSE)", doc.margin_left + 16, doc.cursor_y - 48, font="F2", size=20, rgb=(1, 1, 1))
    doc.draw_text("The Master Startup Blueprint: Scaling to Pan-India Market Dominance", doc.margin_left + 16, doc.cursor_y - 66, font="F1", size=10.5, rgb=(0.85, 0.90, 0.98))
    
    doc.draw_text("Direct-to-Craftsman Model  |  Zero-Brokerage Programmatic SEO  |  Solid Wood Heritage", doc.margin_left + 16, doc.cursor_y - 84, font="F2", size=8.0, rgb=(0.02, 0.75, 0.52))
    
    doc.cursor_y -= (banner_h + 16)
    
    # The Historic Breakthrough Callout
    doc.add_callout(
        "HISTORIC BREAKTHROUGH: ONLINE CARPENTRY ORDERS OFFICIALLY PROVEN",
        [
            "VALIDATED TRACTION: In November 2026, CarpenterBullet deployed hyper-local programmatic SEO across Chennai.",
            "DIRECT CUSTOMER ORDERS: Within days, 4 high-intent customer leads & 2 paid doorstep bookings were won in Mannivakkam & Pallavaram.",
            "THE BELIEF VALIDATED: Proves without doubt that Indian homeowners actively book skilled carpentry through a direct website.",
            "COMMISSION EXTINCTION: Customers prefer direct master craftsmen over middleman spam (Justdial) and rigid fees (Urban Company)."
        ],
        fill_rgb=(0.94, 0.98, 0.95),
        border_rgb=(0.02, 0.55, 0.38),
        icon_badge="VALIDATED RECORD"
    )
    
    # Key Metrics Grid
    doc.add_stat_grid([
        ("487", "Indexed URLs", "Local SEO Landing Pages", (0.1, 0.45, 0.85)),
        ("100%", "Direct Orders", "Zero Middleman Fees", (0.02, 0.60, 0.40)),
        ("85/15", "Craftsman Cut", "vs Urban Co 70/30", (0.85, 0.45, 0.05)),
        ("$25B+", "Addressable TAM", "Pan-India Timber Market", (0.50, 0.25, 0.75)),
    ])
    
    # Section 1
    doc.add_heading1("1. The Turning Point: Why Online Ordering Works in India", badge="MARKET PROVEN")
    doc.add_paragraph(
        "For decades, venture capitalists and home services executives believed high-quality carpentry could never be sold directly "
        "through a website without aggregator middlemen. They argued customers only call random classifieds or rely on local hardware shops. "
        "CarpenterBullet has officially disproven that myth. By coupling lightning-fast SSR web infrastructure with hyper-local pincode "
        "intelligence (Mannivakkam 600048, Pallavaram 600043) and instant 2-Minute WhatsApp Photo Estimates, real Chennai homeowners clicked, "
        "inquired, and paid money for doorstep services."
    )
    doc.add_paragraph(
        "The reason is simple: Urban Company takes 25% to 30% cuts and assigns anonymous gig-workers without custom timber skills; Justdial "
        "sells phone numbers to 10 spam agencies. CarpenterBullet provides the homeowner what they truly crave: direct, dignified contact with "
        "Master Craftsman Alexander Raja (+91 82486 51695) and verified local carpenters who arrive in 15-30 minutes with transparent pricing."
    )
    
    # =========================================================================
    # PAGE 2: THE 3-ENGINE ARCHITECTURE & COMPETITIVE DOMINANCE
    # =========================================================================
    doc.start_new_page()
    
    doc.add_heading1("2. The 3-Engine Flywheel Architecture", badge="SUSTAINABLE MOAT")
    doc.add_paragraph(
        "Unlike generic repair apps that are trapped in low-margin emergency repairs, CarpenterBullet operates three mutually reinforcing engines. "
        "Each engine feeds the next, creating an unbreakable flywheel of customer acquisition, high-margin revenue, and lifelong retention."
    )
    
    doc.add_bullet(
        "Engine 1 (Doorstep Rapid Repairs)", 
        "Door trimming, Godrej lock fitting, hydraulic kitchen hinges, bed dismantling. Ticket: Rs. 179 - Rs. 1,200. "
        "Acts as the 'Trojan Horse' to enter customer living rooms with virtually zero customer acquisition cost (CAC)."
    )
    doc.add_bullet(
        "Engine 2 (Custom Solid Wood Furniture)", 
        "Handcrafted Teak beds, dining tables, pooja mandirs, solid wood modular kitchens, and the iconic Amma Wooden Water Can. "
        "Ticket: Rs. 15,000 - Rs. 2,50,000. High-margin South Indian artisanal joinery fabricated directly in our master workshops."
    )
    doc.add_bullet(
        "Engine 3 (Raw Timber & Hardware Supply)", 
        "Kiln-dried CP Teak, Neem timber, BWP waterproof plywood, and commercial soft-close fittings supplied to both homeowners "
        "and our expanding craftsman network at wholesale factory margins. Ticket: Rs. 5,000 - Rs. 5,00,000."
    )
    
    doc.add_heading1("3. Head-to-Head Competitive Analysis", badge="WINNING ADVANTAGE")
    doc.add_paragraph(
        "Here is why CarpenterBullet consistently out-converts and out-delivers incumbents across every vital customer dimension:"
    )
    
    doc.add_table(
        headers=["Strategic Dimension", "Urban Company", "Justdial / Sulekha", "CarpenterBullet WoodVerse"],
        rows=[
            ["Model", "Anonymous Gig App", "Lead Selling Broker", "Direct Master Craftsman Network"],
            ["Commission Taken", "25% - 30% from Worker", "Charges Rs. 5,000+ per lead", "Only 15% (Worker retains 85%)"],
            ["Customer Privacy", "App Account Mandated", "Phone sold to 8-10 vendors", "100% Anti-Spam Direct Contact"],
            ["Solid Timber & Furniture", "None (Only light repairs)", "Zero accountability", "Master Workshop Custom Builds"],
            ["Instant Estimation", "Rigid app checkout", "Endless cold calls", "2-Minute WhatsApp Photo Quote"],
            ["Language & Trust", "Impersonal customer desk", "High friction", "Bilingual Tamil + English Craftsmen"]
        ],
        col_widths=[0.24, 0.25, 0.25, 0.26]
    )
    
    doc.add_heading1("4. The Trojan Horse Market Capture Playbook", badge="10X REVENUE MULTIPLIER")
    doc.add_paragraph(
        "Every doorstep repair is an audition for a high-ticket home transformation. We train our network carpenters to execute "
        "the 'Free 5-Point Home Woodwork Health Check' before packing their toolkit:"
    )
    doc.add_bullet("1. Modular Kitchen Check", "Inspect hydraulic soft-close hinges and drawer runner friction before wood swelling damages shutters.")
    doc.add_bullet("2. Wardrobe Alignment", "Check sliding channels and magnetic catches in master bedrooms for premature friction wear.")
    doc.add_bullet("3. Main Door Security", "Test deadbolt dead-center throw and frame moisture penetration in entryway teak frames.")
    doc.add_bullet("4. Termite Risk Inspection", "Complimentary check around bathroom door base frames and wet-area skirting boards.")
    doc.add_bullet("5. Custom Quotation", "Hand the homeowner a clean instant WhatsApp quote for any future TV units, pooja mandirs, or shoe racks.")
    
    # =========================================================================
    # PAGE 3: CHENNAI 45-LOCALITY GRID & HYPER-LOCAL SEO DOMINATION
    # =========================================================================
    doc.start_new_page()
    
    doc.add_heading1("5. The Chennai 45-Locality Programmatic SEO Grid", badge="487 INDEXED URLS")
    doc.add_paragraph(
        "To achieve #1 Google rankings across every neighborhood in Chennai, CarpenterBullet generated and indexed 487 high-performance "
        "programmatic landing pages. Each page embeds Schema.org LocalBusiness, geo-coordinates, verified telephone links, and local landmarks:"
    )
    
    doc.add_bullet(
        "Zone 1: South Chennai Corridor (Active & Winning)",
        "Mannivakkam (600048), Vandalur (600048), Perungalathur (600063), Tambaram (600045), Pallavaram (600043), "
        "Chromepet (600044), Guduvanchery (603202), Urapakkam (603210), Mudichur (600048), Selaiyur (600073), Medavakkam (600100)."
    )
    doc.add_bullet(
        "Zone 2: IT & High-Income Expressway",
        "Sholinganallur (600119), Velachery (600042), Navalur (603103), Thoraipakkam (600097), Perumbakkam (600100), "
        "Siruseri (603103), Kelambakkam (603103), Karapakkam (600097), Madipakkam (600091)."
    )
    doc.add_bullet(
        "Zone 3: Central & Coastal Premium",
        "Adyar (600020), Besant Nagar (600090), Thiruvanmiyur (600041), Mylapore (600004), Alwarpet (600018), "
        "T. Nagar (600017), Nungambakkam (600034), Guindy (600032)."
    )
    doc.add_bullet(
        "Zone 4: West Chennai Manufacturing & Residential",
        "Porur (600116), Ramapuram (600089), Iyyappanthangal (600056), Maduravoyal (600095), Poonamallee (600056), "
        "Valasaravakkam (600087), Manapakkam (600125)."
    )
    doc.add_bullet(
        "Zone 5: North & Central Metro Hubs",
        "Anna Nagar (600040), Mogappair (600037), Ambattur (600053), Kolathur (600099), Kilpauk (600010), "
        "Vadapalani (600026), KK Nagar (600078), Royapettah (600014)."
    )
    
    doc.add_heading1("6. Conversion Rate Optimization (CRO) Playbook", badge="HIGH VELOCITY")
    doc.add_paragraph(
        "Traffic is worthless without aggressive on-page conversion. The CarpenterBullet platform enforces 5 high-converting triggers:"
    )
    doc.add_bullet("1. WhatsApp Photo Quote Button", "Prominent 1-click button allowing homeowners to send a picture of their broken door or lock for an instant 2-minute estimate.")
    doc.add_bullet("2. Sticky Mobile Quick-Action Bar", "Docks permanently to the bottom of the screen on all phone devices with 1-tap WhatsApp and 1-tap direct phone call.")
    doc.add_bullet("3. Tamil & English Dual Trust", "Features native Tamil reassurance: 'தமிழ் & English பேசும் கைதேர்ந்த தச்சர்கள் — 100% நேரடி தொடர்பு'.")
    doc.add_bullet("4. Upfront Transparent Pricing", "Clear breakdown (e.g. Door trimming Rs. 179, Lock fitting Rs. 249, Hinge alignment Rs. 149) eliminating fear of overcharging.")
    doc.add_bullet("5. Anti-Spam Privacy Seal", "Reassures users that their phone number is 100% private and never sold to third-party telemarketers.")
    
    # =========================================================================
    # PAGE 4: PAN-INDIA EXPANSION & SUPPLY-SIDE DOMINANCE
    # =========================================================================
    doc.start_new_page()
    
    doc.add_heading1("7. Pan-India Geographic Expansion Roadmap", badge="4-PHASE ROADMAP")
    doc.add_paragraph(
        "Following validated product-market fit in Greater Chennai, CarpenterBullet will scale via our Hub-and-Spoke craftsman deployment model:"
    )
    
    doc.add_table(
        headers=["Phase & Timeline", "Target Cities & Micro-Markets", "Operational Focus", "Revenue Milestone"],
        rows=[
            ["Phase 1 (Months 1-3)", "Greater Chennai, Chengalpattu, Kanchipuram", "45 Localities, Doorstep Repairs + Teak Pre-orders", "Rs. 15 - 25 Lakhs / mo"],
            ["Phase 2 (Months 4-6)", "Coimbatore, Madurai, Trichy, Salem, Pondy", "Tier-2 Tamil Nadu Hubs, Temple Carvings & Joinery", "Rs. 50 - 75 Lakhs / mo"],
            ["Phase 3 (Months 7-12)", "Bangalore (Whitefield/HSR), Hyderabad (OMR)", "High-ticket IT corridor apartments & flat-pack setups", "Rs. 1.5 - 2.5 Crore / mo"],
            ["Phase 4 (Year 2+)", "Mumbai, Pune, NCR + Pan-India Timber B2B", "National solid wood marketplace & raw timber supply", "Rs. 5+ Crore / mo"]
        ],
        col_widths=[0.22, 0.32, 0.30, 0.16]
    )
    
    doc.add_heading1("8. The 85/15 Craftsman Revenue Revolution", badge="SUPPLY-SIDE LOCK-IN")
    doc.add_paragraph(
        "A marketplace lives and dies by the quality and loyalty of its service providers. Aggregators exploit craftsmen as disposable gig workers. "
        "CarpenterBullet treats carpenters as master artisans and co-owners of our success:"
    )
    doc.add_bullet("Unmatched Earnings Retention", "Craftsmen keep 85% of labor revenue, compared to only 70% on Urban Company. This ensures immediate supply loyalty.")
    doc.add_bullet("Hyper-Local Radius (3-5 km)", "Carpenters work within their neighborhood cluster, eliminating 2 hours of daily traffic fatigue.")
    doc.add_bullet("Wholesale Tool & Timber Subsidies", "Network craftsmen buy kiln-dried timber and heavy-duty cordless power tools at factory wholesale prices.")
    doc.add_bullet("Craftsman Dignity & Pride", "Branded uniforms, official digital identity badges, and master artisan video profiles on Instagram (@business_raja.c).")
    
    # Founder Manifesto & Contact Box
    doc.cursor_y -= 10
    box_manifesto_h = 95
    doc.rect(doc.margin_left, doc.cursor_y - box_manifesto_h, doc.printable_width, box_manifesto_h,
             fill_rgb=(0.06, 0.10, 0.18), stroke_rgb=(0.85, 0.45, 0.05), line_width=1.2)
             
    doc.draw_text("THE FOUNDER'S PLEDGE | ALEXANDER RAJA", doc.margin_left + 16, doc.cursor_y - 20, font="F2", size=10, rgb=(0.85, 0.45, 0.05))
    doc.draw_text(
        "\"We have proven that homeowners want authentic craftsmanship, honest pricing, and direct contact with master carpenters. "
        "From Mannivakkam and Pallavaram to every corner of India, CarpenterBullet will build the most trusted, heirloom-grade woodworking "
        "enterprise in the nation.\"",
        doc.margin_left + 16, doc.cursor_y - 38, font="F3", size=8.8, rgb=(0.90, 0.94, 1.0)
    )
    doc.draw_text(
        "Alexander Raja - Founder & Master Craftsman  |  WhatsApp: +91 82486 51695  |  Instagram: @business_raja.c",
        doc.margin_left + 16, doc.cursor_y - 58, font="F2", size=8.2, rgb=(0.02, 0.75, 0.52)
    )
    doc.draw_text(
        "Official Web Portal: www.carpenterbullet.com  |  Sitemap Engine: 487 Active Programmatic Doorstep Pages",
        doc.margin_left + 16, doc.cursor_y - 74, font="F1", size=8.0, rgb=(0.75, 0.82, 0.92)
    )
    
    # Save PDF
    pdf_bytes = doc.finalize()
    return pdf_bytes

if __name__ == "__main__":
    pdf_data = generate_blueprint()
    
    output_paths = [
        "/Users/apple/Downloads/carpenterbullet-woodverse-main/CARPENTERBULLET_NO1_MARKET_DOMINATION_BLUEPRINT.pdf",
        "/Users/apple/Downloads/carpenterbullet-woodverse-main/public/CARPENTERBULLET_NO1_MARKET_DOMINATION_BLUEPRINT.pdf",
        "/Users/apple/.gemini/antigravity/brain/e62d8112-ee06-4b0c-8871-7826498cf285/CARPENTERBULLET_NO1_MARKET_DOMINATION_BLUEPRINT.pdf"
    ]
    
    for path in output_paths:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as f:
            f.write(pdf_data)
        print(f"Generated PDF: {path} ({len(pdf_data):,} bytes)")

