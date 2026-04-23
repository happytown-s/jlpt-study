import sys
p = sys.argv[1]
with open(p, 'r', encoding='utf-8') as f:
    c = f.read()
c = c.replace('\u2018', "'").replace('\u2019', "'").replace('\u201c', '"').replace('\u201d', '"')
with open(p, 'w', encoding='utf-8') as f:
    f.write(c)
print('Fixed smart quotes in', p)
