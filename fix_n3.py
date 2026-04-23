p = r'C:\Users\haro\.openclaw\workspace\jlpt-study\gen_data_n3.py'
with open(p, 'r', encoding='utf-8') as f:
    lines = f.readlines()
for i, line in enumerate(lines):
    if 'han' in line and 'range' in line:
        lines[i] = "A('\u7bc4\u56f2','\u306f\u3093\u3044','range','n','hani')\n"
        print(f'Fixed line {i+1}')
        break
with open(p, 'w', encoding='utf-8') as f:
    f.writelines(lines)
print('Done')
