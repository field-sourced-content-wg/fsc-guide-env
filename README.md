# FSC Guide Environment

**日本語** | [English](README.en.md)

[![Helm Lint](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/helm-lint.yml/badge.svg?branch=main)](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/helm-lint.yml)
[![Antora Build](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/antora-build.yml/badge.svg?branch=main)](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/antora-build.yml)

FSC ガイドワークショップの環境定義 + ガイドコンテンツ（1 リポジトリ）。

ガイドはリポジトリルート（`site.yml` / `ui-config.yml` / `content/`）、ワークロードは `helm/` です。

## ローカルでガイドを確認する

Showroom ガイドは **podman** で起動できる（ホストに npm を入れない）。  
分割 UI（Terminal / Console タブ）は RHDP 上のみ。ローカルはガイド HTML のプレビュー。

```bash
# リポジトリルート（site.yml があるディレクトリ）で実行
cd /path/to/fsc-guide-env

# 1. 初回のみ: コンテナ内でモジュールをインストール
podman run --rm -v "$PWD:/antora" --workdir /antora --entrypoint npm \
  ghcr.io/juliaaano/antora-viewer install @andrew-jones/antora-tabs-extension

# 2. プレビュー起動
podman run --rm --name antora -v "$PWD:/antora" -p 8080:8080 -i -t \
  ghcr.io/juliaaano/antora-viewer
```

ブラウザ: [http://localhost:8080/](http://localhost:8080/)（`/modules/index.html` にリダイレクト）

止め方: 起動したターミナルで `Ctrl+C`。別ターミナルからなら `podman stop antora`。

注意:
- **必ずこのリポのルート**で実行する（`site.yml` が見えること）
- 8080 が埋まっていると起動に失敗する。確認: `lsof -iTCP:8080 -sTCP:LISTEN`。空けられないときは `-p 8081:8080` にして `http://localhost:8081/`
- SELinux ではボリュームに `:z`（例: `"$PWD:/antora:z"`）

## RHDP からのオーダー

詳細は [helm/README.md](helm/README.md) を参照。

ポイント:

1. GitOps Repo URL にこのリポジトリを指定（Path: `helm`）
2. **Deploy Showroom?** を ON（ルートの `site.yml` / `content/` からガイドをデプロイ）

## リポジトリ構成

```
fsc-guide-env/
├── site.yml          # Antora playbook
├── ui-config.yml     # Showroom UI tabs
├── content/          # AsciiDoc guide
│   ├── antora.yml    # nav に日英 2 つの nav.adoc を登録
│   └── modules/
│       ├── ROOT/     # 日本語（nav.adoc / pages/）
│       └── en/       # English（nav.adoc / pages/、ファイル名は ROOT と同じ）
├── supplemental-ui/  # Showroom UI の上書き（日英切り替え）
├── package.json      # Antora extensions (tabs 等)
└── helm/             # App-of-Apps / workloads
```

## 日英 2 言語の構成

- 日本語は `content/modules/ROOT/`、英語は `content/modules/en/`。**ページのファイル名は日英で揃える**（言語切替リンクが同名ページへ飛ぶため）
- ページを追加・改名したら、`ROOT/nav.adoc` と `en/nav.adoc` の両方を更新する
- `supplemental-ui/` で UI バンドルの次の 2 つを上書きしている:
  - `nav-menu.hbs`: サイドバーには表示中の言語の nav だけを出し、先頭に「日本語 | English」切替リンクを差し込む
  - `pagination.hbs`: 前後ページリンクが言語をまたがないようにする
- 言語切替リンクは nav.adoc には書かない。`xref:en:...` を nav に置くと、Antora がページの位置を最初に出現した箇所で判定するため、英語ページの前後リンクやパンくずが崩れる
- 英語版で節アンカーを参照するときは明示 ID（例: `[#injected-variables]`）を使う

## 関連リポジトリ

| リポジトリ | 内容 |
|---|---|
| [fsc-guide-env](https://github.com/field-sourced-content-wg/fsc-guide-env)（このリポジトリ） | 環境定義（`helm/`）+ ガイド（ルート） |
| [fsc-backlog](https://github.com/field-sourced-content-wg/fsc-backlog) | バックログ・課題管理 |
| [field-sourced-content-template](https://github.com/rhpds/field-sourced-content-template) | 公式テンプレート（Helm / Ansible） |
