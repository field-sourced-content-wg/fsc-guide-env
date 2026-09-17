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
3. 以下の通りフォームを入力:

| 項目 | 設定値 | 備考 |
|---|---|---|
| Activity | `Practice / Enablement` | |
| Purpose | `Conduct internal training/enablement` | |
| Salesforce IDs | — | 48時間以内に提供でも可 |
| cluster_size | `sno` | 最小構成で十分 |
| OpenShift Version | `4.22` | デフォルトのまま |
| Select Base Workloads | チェックなし | 不要 |
| Users | チェックなし | |
| **GitOps - Existing Gitops Repo?** | **チェックあり** | |
| **GitOps - Private GitOps repo?** | **チェックあり** | private リポジトリのため |
| **GitOps access key** | **GitHub PAT を入力** | 下記「PAT の作成手順」参照 |
| GitOps Repo URL | `https://github.com/field-sourced-content-wg/fsc-guide-env.git` | |
| GitOps Branch | `main` | |
| GitOps Path | `helm` | |
| AI/LLM Configuration | チェックなし | 不要 |
| Auto-stop | 任意 | |
| Auto-destroy | 任意 | コスト管理のため短めを推奨 |

### PAT の作成手順（Private リポジトリの場合）

1. https://github.com/settings/tokens にアクセス
2. 「**Generate new token (classic)**」をクリック
3. 以下を設定:
   - Note: `RHDP FSC Guide`
   - Expiration: 必要な期間（短めを推奨）
   - Scopes: `repo` にチェック
4. 「**Generate token**」をクリック
5. 生成されたトークンをコピーし、RHDP の「GitOps access key」に貼り付け

> **注意**: トークンは一度しか表示されません。忘れた場合は再生成してください。
> トークンの有効期限が切れると RHDP からリポジトリにアクセスできなくなるため、期限に注意してください。

### 手動デプロイ（ArgoCD）

```bash
oc apply -f deploy/argocd-application.yaml
```

## 関連リポジトリ

| リポジトリ | 内容 |
|---|---|
| [fsc-guide-showroom](https://github.com/field-sourced-content-wg/fsc-guide-showroom) | Showroom コンテンツ（ガイド本体） |
| fsc-guide-env（このリポジトリ） | 環境定義（Helm チャート） |
