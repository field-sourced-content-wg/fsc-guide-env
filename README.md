# FSC Guide Environment

[![Helm Lint](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/helm-lint.yml/badge.svg?branch=main)](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/helm-lint.yml)
[![Antora Build](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/antora-build.yml/badge.svg?branch=main)](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/antora-build.yml)

FSC ガイドワークショップの環境定義 + ガイドコンテンツ（1 リポジトリ）。

ガイド本体（旧 `fsc-guide-showroom`）はリポジトリルートの `site.yml` / `ui-config.yml` / `content/` にあります。ワークロードは `helm/` です。

## ローカルでガイドを確認する

クラスタなしで Antora ガイド（HTML）をプレビューできます。Showroom の分割 UI（Terminal / Console タブ）は RHDP 上のみです。

### macOS / Apple Silicon（npm・動作確認済み）

`quay.io/rhpds/antora` は amd64 専用のため、Apple Silicon では npm の方が確実です。

```bash
npm i -g @antora/cli@3.1 @antora/site-generator@3.1
antora --stacktrace site.yml
python3 -m http.server --directory www 8080
# ブラウザ: http://localhost:8080/modules/index.html
```

### コンテナ（Linux amd64 / viewer）

```bash
# ライブプレビュー
podman run --rm --name antora -v "$PWD:/antora" -p 8080:8080 -i -t ghcr.io/juliaaano/antora-viewer

# ビルドのみ（FSC テンプレと同じイメージ）
podman run --rm -v "$PWD:/antora" -w /antora --entrypoint antora \
  quay.io/rhpds/antora:v1.3.0 site.yml
```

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
| [fsc-guide-env](https://github.com/field-sourced-content-wg/fsc-guide-env)（このリポジトリ） | 環境定義 + ガイド |
| [fsc-guide-showroom](https://github.com/field-sourced-content-wg/fsc-guide-showroom) | 旧ガイド専用リポ（内容はこちらへ統合中） |
| [fsc-backlog](https://github.com/field-sourced-content-wg/fsc-backlog) | バックログ・課題管理 |
