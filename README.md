# FSC Guide Environment

[![Helm Lint](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/helm-lint.yml/badge.svg?branch=main)](https://github.com/field-sourced-content-wg/fsc-guide-env/actions/workflows/helm-lint.yml)

FSC ガイドワークショップのための環境定義リポジトリです。

詳細なセットアップ手順は [helm/README.md](helm/README.md) を参照してください。

## クイックスタート

1. [helm/README.md](helm/README.md) の「RHDP からのオーダー」手順に従って環境を払い出す
2. ArgoCD で全 Application が Synced + Healthy になることを確認
3. Showroom にアクセスしてワークショップを開始

## 関連リポジトリ

| リポジトリ | 内容 |
|---|---|
| [fsc-guide-showroom](https://github.com/field-sourced-content-wg/fsc-guide-showroom) | ワークショップガイド（Showroom コンテンツ） |
| [fsc-guide-env](https://github.com/field-sourced-content-wg/fsc-guide-env)（このリポジトリ） | 環境定義（Helm チャート） |
| [fsc-backlog](https://github.com/field-sourced-content-wg/fsc-backlog) | バックログ・課題管理 |
