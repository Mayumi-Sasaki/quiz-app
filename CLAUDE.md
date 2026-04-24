# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — 一般常識クイズアプリ。HTML / CSS / JavaScript のみで構成された静的 Web アプリケーション。

## 技術スタック

- HTML5
- CSS3
- Vanilla JavaScript（フレームワーク・ビルドツールなし）

## 開発方法

ビルドツールは不要。ブラウザで `index.html` を直接開くか、ローカルサーバーを起動して確認する。

```bash
# Python を使ったシンプルなローカルサーバー
python -m http.server 8080

# Node.js の npx を使う場合
npx serve .
```

## ファイル構成

| ファイル | 役割 |
|---|---|
| `index.html` | 3画面分の HTML（スタート・クイズ・結果）を1ファイルに定義。`.hidden` クラスで表示切替。 |
| `style.css` | 全スタイル。カードベースのレイアウト、フィードバック色（正解:緑 / 不正解:赤）、プログレスバーのアニメーション。 |
| `script.js` | クイズデータ（`questions` 配列）と全ロジックを管理。画面遷移は `showScreen()` が担当。 |

## アーキテクチャ

画面は `start-screen` / `quiz-screen` / `result-screen` の3つの `<div>` で構成され、`showScreen()` が `.hidden` クラスを付け外しすることで切り替わる。

状態はモジュールスコープの変数 `currentIndex`・`score`・`answered` の3つだけで管理している。`answered` フラグにより、回答済みの問題への二重クリックを防止している。

問題データは `script.js` の `questions` 配列にハードコードされており、各オブジェクトは `text`・`choices`・`correct`（インデックス）・`explanation` の4フィールドを持つ。
