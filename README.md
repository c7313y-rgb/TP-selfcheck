# 教員セルフチェックアプリ

先生が、授業づくり・探究/PBL・企業/地域連携・評価・振り返りについて、現在の状況と悩みを整理するためのGitHub Pages対応アプリです。

## 主な機能

- PC/スマホ対応のレスポンシブUI
- 24問・6領域のセルフチェック
- 悩みの選択チップと自由記述欄
- 診断結果の即時表示
- 6領域スコアの可視化
- おすすめの進み方を表示
- 相談メール作成（mailto）
- CSV出力
- 結果要約コピー
- 印刷/PDF保存

## 6つの診断領域

1. 教育観・授業観
2. 対話型授業
3. 探究・企業/地域連携
4. 授業設計・評価
5. ICT・AI活用
6. 振り返り・成果共有

## 相談メール送信先

初期設定では `c7313y@gmail.com` にしています。変更する場合は `app.js` の先頭にある `MAIL_TO` を修正してください。

```js
const MAIL_TO = 'c7313y@gmail.com';
```

## GitHub Pages公開手順

1. このフォルダの中身をGitHubリポジトリにアップロード
2. GitHubの `Settings` を開く
3. `Pages` を開く
4. `Branch: main` / `/root` を選択
5. 保存後、数分で公開URLが発行されます

## ファイル構成

```text
tp-selfcheck-app/
├── index.html
├── style.css
├── app.js
├── README.md
├── DEPLOY_CHECKLIST.md
└── assets/
    └── photos/
```
