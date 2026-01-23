
css_template = """/* Custom Botpress Styling */
.bp-widget-launcher {
    background-image: url('data:image/png;base64,{base64_string}') !important;
    background-size: cover !important;
    background-position: center !important;
    background-repeat: no-repeat !important;
    background-color: transparent !important;
    box-shadow: none !important;
    border-radius: 50% !important;
    width: 60px !important;
    height: 60px !important;
}

/* Hide the default SVG icon */
.bp-widget-launcher svg {
    display: none !important;
}

/* Ensure the button is still clickable and visible container */
.bp-widget-widget {
    background: transparent !important;
    box-shadow: none !important;
}
"""

with open(r'c:\Users\jainf\OneDrive\Desktop\Medireach\public\chatbot_base64.txt', 'r') as f:
    base64_str = f.read().strip()

new_css = css_template.replace('{base64_string}', base64_str)

with open(r'c:\Users\jainf\OneDrive\Desktop\Medireach\public\chatbot.css', 'w') as f:
    f.write(new_css)
