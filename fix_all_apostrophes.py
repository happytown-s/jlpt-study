import re

base = r'C:\Users\haro\.openclaw\workspace\jlpt-study'
files = ['gen_data_n2.py', 'gen_data_n1.py', 'gen_data_n3.py', 'gen_data_n4.py', 'gen_data.py', 'gen_data_grammar.py']

for fname in files:
    p = f'{base}\\{fname}'
    with open(p, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Fix pattern: romaji values containing ' (apostrophe) inside single-quoted strings
    # Find all A('word','reading','meaning','pos','romaji') calls
    # Replace ' in romaji fields with nothing
    
    original = content
    
    # Replace common problematic romaji: ken'i -> keni, han'i -> hani, etc.
    fixes = {
        "ken'i": "keni",
        "han'i": "hani", 
        "zensei": "zensei",
        "kouen": "kouen",
        "ronriteki": "ronriteki",
        "hironriteki": "hironriteki",
        "chuushouteki": "chuushouteki",
        "kakuittteki": "kakuittteki",
    }
    
    for bad, good in fixes.items():
        # Only replace inside romaji parameter (after last comma before closing paren)
        content = content.replace(f"'{bad}'", f"'{good}'")
    
    if content != original:
        with open(p, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f'Fixed {fname}')
    else:
        print(f'{fname}: no changes needed')
