# JLPT Study

> 日本語能力試験（JLPT）N1〜N5対策のWebアプリケーション

## Features

- JLPT対策クイズ -- 語彙・文法・読解の3セクション対応
- 語彙学習 -- 570語のレベル別フラッシュカード
- 文法ガイド -- 139パターンの例文・接続・対比を収録
- 学習進捗管理 -- localStorageによる解答履歴の記録
- ダークテーマUI -- 赤系アクセントのダークスキーム

## Contents

### Quiz（JLPT対策）
- 300問（N1〜N5各60問）
- セクション一覧（問題数）:
  - Grammar: 103
  - Vocabulary: 100
  - Reading: 97
- レベル別内訳:
  - N1: 60問
  - N2: 60問
  - N3: 60問
  - N4: 60問
  - N5: 60問
- クイズモード: レベル選択、ランダム出題、解説表示

### Vocabulary（語彙学習）
- 570問
- レベル別内訳:
  - N5: 131
  - N3: 115
  - N4: 113
  - N1: 108
  - N2: 103
- 各項目に読み方、意味、品詞、ローマ字、用例を収録

### Grammar（文法ガイド）
- 139パターン
- レベル別内訳:
  - N2: 29
  - N3: 28
  - N1: 28
  - N5: 27
  - N4: 27
- 各項目に意味、接続形、例文、英訳、対比を収録

### Progress（進捗管理）
- 解答履歴と正答率の確認

## Tech Stack

- React 19 + TypeScript
- Vite（ビルドツール）
- Tailwind CSS（スタイリング）
- localStorage（進捗データ永続化）

## Usage

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:5173` にアクセス。

## Deployment

```bash
npm run build
```

`dist/` ディレクトリを任意の静的ホスティングサービスにデプロイ。

## License: MIT
