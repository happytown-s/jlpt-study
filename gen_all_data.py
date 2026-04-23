#!/usr/bin/env python3
"""Generate vocab.json and grammar.json for JLPT study app."""
import json, os, sys

base = os.path.dirname(os.path.abspath(__file__))

V = []
G = []

def _ex(w, r, m, p):
    if p == 'verb':
        return [
            {'jp': w + 'します。', 'en': f'I will {m}.', 'romaji': f'{r} shimasu.'},
            {'jp': w + 'ましたか。', 'en': f'Did you {m}?', 'romaji': f'{r} mashita ka.'},
            {'jp': w + 'たいです。', 'en': f'I want to {m}.', 'romaji': f'{r} tai desu.'},
        ]
    elif p == 'noun':
        return [
            {'jp': w + 'が好きです。', 'en': f'I like {m}.', 'romaji': f'{r} ga suki desu.'},
            {'jp': w + 'はどこですか。', 'en': f'Where is the {m}?', 'romaji': f'{r} wa doko desu ka.'},
            {'jp': w + 'を見ました。', 'en': f'I saw the {m}.', 'romaji': f'{r} o mimashita.'},
        ]
    elif p in ('adjective', 'intransitive verb', 'transitive verb'):
        return [
            {'jp': w + 'ですね。', 'en': f'It is {m}, is it not.', 'romaji': f'{r} desu ne.'},
            {'jp': w + 'は大切です。', 'en': f'{m.capitalize()} is important.', 'romaji': f'{r} wa taisetsu desu.'},
            {'jp': 'あまり' + w + 'ではありません。', 'en': f'It is not very {m}.', 'romaji': f'Amari {r} dewa arimasen.'},
        ]
    else:
        return [
            {'jp': w + 'を使います。', 'en': f'I use {m}.', 'romaji': f'{r} o tsukaimasu.'},
            {'jp': w + 'が必要です。', 'en': f'I need {m}.', 'romaji': f'{r} ga hitsuyou desu.'},
            {'jp': w + 'を知っていますか。', 'en': f'Do you know about {m}?', 'romaji': f'{r} o shitte imasu ka.'},
        ]

L = 'N5'
def A(w, r, m, p, rm):
    pos_map = {'v': 'verb', 'n': 'noun', 'a': 'adjective', 'i': 'intransitive verb', 't': 'transitive verb', 'adv': 'adverb'}
    V.append({'word': w, 'reading': r, 'meaning': m, 'level': L, 'pos': pos_map.get(p, p),
              'romaji': rm, 'examples': _ex(w, r, m, pos_map.get(p, p))})

def GP(pat, mean, form, ex, exEn, con=''):
    G.append({'pattern': pat, 'meaning': mean, 'level': L, 'formation': form,
              'example': ex, 'exampleEn': exEn, 'contrast': con})

# Execute data files in order
for fname in ['gen_data.py', 'gen_data_n4.py', 'gen_data_n3.py', 'gen_data_n2.py', 'gen_data_n1.py', 'gen_data_grammar.py']:
    fpath = os.path.join(base, fname)
    if os.path.exists(fpath):
        print(f'Loading {fname}...')
        with open(fpath, encoding='utf-8') as f:
            exec(f.read())
    else:
        print(f'WARNING: {fname} not found')

# Validate uniqueness
words = set()
for v in V:
    if v['word'] in words:
        print(f'DUPLICATE WORD: {v["word"]} ({v["level"]})')
    words.add(v['word'])

pats = set()
for g in G:
    if g['pattern'] in pats:
        print(f'DUPLICATE GRAMMAR: {g["pattern"]} ({g["level"]})')
    pats.add(g['pattern'])

print(f'\nVocab: {len(V)} total ({len(words)} unique)')
for lv in ['N5', 'N4', 'N3', 'N2', 'N1']:
    c = len([v for v in V if v['level'] == lv])
    print(f'  {lv}: {c}')

print(f'Grammar: {len(G)} total ({len(pats)} unique)')
for lv in ['N5', 'N4', 'N3', 'N2', 'N1']:
    c = len([g for g in G if g['level'] == lv])
    print(f'  {lv}: {c}')

out = os.path.join(base, 'src', 'data')
os.makedirs(out, exist_ok=True)

with open(os.path.join(out, 'vocab.json'), 'w', encoding='utf-8') as f:
    json.dump(V, f, ensure_ascii=False, indent=2)
with open(os.path.join(out, 'grammar.json'), 'w', encoding='utf-8') as f:
    json.dump(G, f, ensure_ascii=False, indent=2)
print('\nWrote vocab.json and grammar.json')
