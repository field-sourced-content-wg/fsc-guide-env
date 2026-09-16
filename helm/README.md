# FSC Guide Environment

FSC ガイドワークショップのための環境定義リポジトリ。

## コンポーネント

| コンポーネント | 用途 |
|---|---|
| OpenShift GitOps (ArgoCD) | FSC の App of Apps パターンを体験 |

## デプロイ方法

### RHDP からのオーダー

1. https://demo.redhat.com にアクセス
2. 「Field Sourced Content」を選択
3. 以下を入力:
   - Repository URL: `https://github.com/okadamas/exp-mokada-fsc-guide-env.git`
   - Branch: `main`
   - Path: `helm`

### 手動デプロイ（ArgoCD）

```bash
oc apply -f deploy/argocd-application.yaml
```

## 関連リポジトリ

| リポジトリ | 内容 |
|---|---|
| [exp-mokada-fsc-guide](https://github.com/okadamas/exp-mokada-fsc-guide) | Showroom コンテンツ（ガイド本体） |
| exp-mokada-fsc-guide-env（このリポジトリ） | 環境定義（Helm チャート） |
