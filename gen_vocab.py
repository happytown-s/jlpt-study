#!/usr/bin/env python3
"""Generate vocab.json (600 words) and grammar.json (135 points) for JLPT study app."""
import json, os

vocab = []
grammar = []

def add_vocab(w, r, m, l, p, rm, exs):
    vocab.append({'word':w,'reading':r,'meaning':m,'level':l,'pos':p,'romaji':rm,
        'examples':[{'jp':e[0],'en':e[1],'romaji':e[2]} for e in exs]})

def add_grammar(pat, mean, l, form, ex, exEn, contrast=''):
    grammar.append({'pattern':pat,'meaning':mean,'level':l,'formation':form,
        'example':ex,'exampleEn':exEn,'contrast':contrast})

# Will be populated by gen_vocab_n5.py ... gen_vocab_n1.py and gen_grammar.py
# Run those first, then this combines them.

# For now, generate everything inline below
exec(open(os.path.join(os.path.dirname(__file__), 'gen_data_n5.py'), encoding='utf-8').read())
exec(open(os.path.join(os.path.dirname(__file__), 'gen_data_n4.py'), encoding='utf-8').read())
exec(open(os.path.join(os.path.dirname(__file__), 'gen_data_n3.py'), encoding='utf-8').read())
exec(open(os.path.join(os.path.dirname(__file__), 'gen_data_n2.py'), encoding='utf-8').read())
exec(open(os.path.join(os.path.dirname(__file__), 'gen_data_n1.py'), encoding='utf-8').read())
exec(open(os.path.join(os.path.dirname(__file__), 'gen_data_grammar.py'), encoding='utf-8').read())

# Validate
words = set()
for v in vocab:
    if v['word'] in words:
        print(f'DUPLICATE WORD: {v["word"]} at level {v["level"]}')
    words.add(v['word'])

pats = set()
for g in grammar:
    if g['pattern'] in pats:
        print(f'DUPLICATE GRAMMAR: {g["pattern"]} at level {g["level"]}')
    pats.add(g['pattern'])

print(f'Vocab: {len(vocab)} words ({len(words)} unique)')
for l in ['N5','N4','N3','N2','N1']:
    c = len([v for v in vocab if v['level']==l])
    print(f'  {l}: {c}')

print(f'Grammar: {len(grammar)} points ({len(pats)} unique)')
for l in ['N5','N4','N3','N2','N1']:
    c = len([g for g in grammar if g['level']==l])
    print(f'  {l}: {c}')

with open('src/data/vocab.json', 'w', encoding='utf-8') as f:
    json.dump(vocab, f, ensure_ascii=False, indent=2)
with open('src/data/grammar.json', 'w', encoding='utf-8') as f:
    json.dump(grammar, f, ensure_ascii=False, indent=2)
print('Done! Wrote vocab.json and grammar.json')
