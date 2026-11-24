# FSC Guide Environment

[![Helm Lint](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/helm-lint.yml/badge.svg?branch=main)](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/helm-lint.yml)
[![Antora Build](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/antora-build.yml/badge.svg?branch=main)](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/antora-build.yml)

FSC ガイドワークショップの環境定義 + ガイドコンテンツ（1 リポジトリ）。

ガイドはリポジトリルート（`site.yml` / `ui-config.yml` / `content/`）、ワークロードは `helm/` です（旧 `fsc-guide-showroom` はルートへ統合済み）。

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

ポイント（FSC テンプレ更新後）:

1. GitOps Repo URL にこのリポジトリを指定（Path: `helm`）
2. **Deploy Showroom?** を ON（ルートの `site.yml` / `content/` からガイドをデプロイ）
3. Helm 側の `components.showroom.enabled` は `false`（自前 Showroom 二重デプロイを避ける）

## リポジトリ構成

```
fsc-guide-env/
├── site.yml          # Antora playbook
├── ui-config.yml     # Showroom UI tabs
├── content/          # AsciiDoc guide
├── package.json      # Antora extensions (tabs 等)
└── helm/             # App-of-Apps / workloads
```

## 関連リポジトリ

| リポジトリ | 内容 |
|---|---|
| [fsc-guide-env](https://github.com/field-sourced-content-wg/fsc-guide-env)（このリポジトリ） | 環境定義（`helm/`）+ ガイド（ルート） |
| [fsc-guide-showroom](https://github.com/field-sourced-content-wg/fsc-guide-showroom) | 旧ガイド専用リポ（統合済み・参照のみ） |
| [fsc-backlog](https://github.com/field-sourced-content-wg/fsc-backlog) | バックログ・課題管理 |
