import sys, os

base = r'C:\Users\haro\.openclaw\workspace\jlpt-study'
files = ['gen_data_n2.py', 'gen_data_n1.py', 'gen_data_grammar.py', 'gen_data_n4.py', 'gen_data.py']

for fname in files:
    p = os.path.join(base, fname)
    with open(p, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    fixed = 0
    new_lines = []
    for i, line in enumerate(lines):
        # Check for unescaped single quotes inside single-quoted strings
        # Pattern: 'text' text' text' - the middle quote breaks it
        # We detect by checking if line has odd number of single quotes (excluding comments)
        stripped = line.split('#')[0]  # remove comments
        sq_count = stripped.count("'")
        if sq_count % 2 != 0:
            # Find the problematic romaji value and escape it
            # Replace any ' inside romaji with nothing
            parts = line.strip().rstrip(',)')
            if parts.endswith("'"):
                # This is likely fine
                new_lines.append(line)
                continue
            # Try to fix by finding the romaji field
            new_lines.append(line)  # keep original for now
            print(f'  Odd quotes on line {i+1} of {fname}: {line.strip()[:60]}...')
            fixed += 1
        else:
            new_lines.append(line)
    if fixed:
        print(f'{fname}: {fixed} lines with odd quotes')
    else:
        print(f'{fname}: OK')
