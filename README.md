# X Image Original Sizer

## 概要 (Overview)
X (旧Twitter) の画像ビューアでプレビュー表示された写真の URL をオリジナルサイズ (`name=orig`) に自動で書き換える Firefox 拡張機能です。右クリック保存時に高解像度の画像を取得できます。

## 主な機能 (Features)
- `https://x.com/*` で開かれる画像ビューア内の `<img>` 要素を監視
- `history.pushState` / `popstate` をフックしてプレビュー遷移を検知
- 画像の `src` と `srcset` をオリジナル解像度の URL へ統一
- 既存のビューア挙動や右クリックメニューはそのまま維持

## インストール (Installation)
TBD

## 使い方 (Usage)
1. x.com で任意のポストを開き、画像プレビューを表示します。
2. 拡張機能が自動で `name=orig` の URL に書き換えるため、右クリックして保存するとオリジナルサイズの画像が保存されます。

## 開発 (Development)
- Firefox で一時読み込みする場合は `about:debugging#/runtime/this-firefox` を開き、「一時的なアドオンを読み込む」から `manifest.json` を選択します。
- DOM 構造やナビゲーション検知のメモは `docs/` ディレクトリにまとめています。
- 公開用の ZIP を作成するには以下を実行します。
  ```bash
  zip -r dist-x-img-orig-sizer-0.1.0.zip manifest.json src icons
  ```

## 貢献 (Contributing)
- Issue や Pull Request は歓迎します。バグ報告の際は再現手順と期待する挙動を記載してください。

## ライセンス (License)
MIT License
