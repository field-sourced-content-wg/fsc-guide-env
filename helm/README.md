# FSC Guide Environment

FSC ガイドワークショップのための環境定義リポジトリ。

## コンポーネント

| コンポーネント | 状態 | 用途 |
|---|---|---|
| Showroom | `enabled: true` | FSC ガイドコンテンツを自動デプロイ・表示 |
| Hello World | `enabled: true` | サンプルアプリ（動作確認＋ハンズオン教材） |
| Operator (Web Terminal) | `enabled: false` | 必要時に有効化 |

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

### オーダー後の流れ

1. **メールを待つ**: RHDP からメールで環境情報が届くまで待つ（通常 15〜30 分）
2. **RHDP ダッシュボードを確認**: メール内のリンク、または https://demo.redhat.com の「Services」から環境の詳細を開く
   - Status が `Running` になっていることを確認
   - OpenShift Console URL、API URL、Username が表示される
3. **OpenShift コンソールにログイン**: 表示された Console URL に Username でログイン
4. **ArgoCD UI にアクセス**: 以下の URL でアクセス（`<クラスタドメイン>` は Console URL から読み取る）
   ```
   https://openshift-gitops-server-openshift-gitops.apps.<クラスタドメイン>
   ```
   例: Console URL が `https://console-openshift-console.apps.cluster-xxxxx.dyn.redhatworkshops.io` の場合
   ```
   https://openshift-gitops-server-openshift-gitops.apps.cluster-xxxxx.dyn.redhatworkshops.io
   ```
5. **ArgoCD にログイン**: 「Log in via OpenShift」をクリックし、OpenShift と同じ認証情報でログイン
6. **Application を確認**: 以下が `Synced` + `Healthy` になっていれば成功
   - `field-content` — 親 Application（App of Apps）
   - `field-content-showroom` — Showroom コンテンツ（自動デプロイ）
   - `field-content-hello-world` — サンプルアプリ
7. **Showroom にアクセス**: ArgoCD の `field-content-showroom` Application 内の Route URL を確認し、ブラウザで開く

> **注意**: RHDP からオーダーした場合、ArgoCD Application は RHDP が自動作成します。
> Showroom も Helm コンポーネントとして自動デプロイされるため、手動操作は不要です。

### 確認ポイント

- [ ] ArgoCD で全 Application が `Synced` + `Healthy`
- [ ] Showroom にブラウザでアクセスでき、サイドバーに全11ページが表示される
- [ ] Hello World アプリが動作している
- [ ] 各ページの内容が正しく表示される（テーブル、コードブロック等）

## 関連リポジトリ

| リポジトリ | 内容 |
|---|---|
| [fsc-guide-showroom](https://github.com/field-sourced-content-wg/fsc-guide-showroom) | Showroom コンテンツ（ガイド本体） |
| fsc-guide-env（このリポジトリ） | 環境定義（Helm チャート） |
