p = r'C:\Users\haro\.openclaw\workspace\jlpt-study\gen_data_n2.py'
with open(p, 'rb') as f:
    data = f.read()
# Find 'ken' near 'charge'
idx = data.find(b'charge')
if idx >= 0:
    chunk = data[idx-30:idx+30]
    print(repr(chunk))
    # Find any non-ascii quotes
    for i, b in enumerate(chunk):
        if b == 0xe2 or b == 0x27:
            print(f'  byte {i}: {b} (0x{b:02x}) context: {repr(chunk[max(0,i-3):i+3])}')
