# FSC Guide Environment

FSC ガイドワークショップのための環境定義リポジトリ。

## コンポーネント

| コンポーネント | 状態 | 用途 |
|---|---|---|
| Showroom (Helm) | `enabled: false` | 旧自前デプロイ。ガイドはリポルートへ統合済み。RHDP の **Deploy Showroom?** を使う |
| Hello World | `enabled: true` | サンプルアプリ（動作確認＋ハンズオン教材） |
| Operator (Web Terminal) | `enabled: false` | 必要時に有効化 |

ガイドソース: リポジトリルートの `site.yml` / `ui-config.yml` / `content/`（旧 `fsc-guide-showroom`）。

## デプロイ方法

### デプロイ前の準備

| リポジトリ | Visibility | 理由 |
|---|---|---|
| fsc-guide-env（このリポ） | private 可 | GitOps + Showroom ともオーダー時の PAT で取得可能（新 FSC） |

> 旧構成（Helm で別リポの showroom を clone）では content リポが public 必須でした。ルート統合 + **Deploy Showroom?** ではその制約は緩和されています。

### RHDP からのオーダー

1. https://demo.redhat.com にアクセス
2. 「Field Sourced Content - OpenShift Base」を選択
3. 以下の通りフォームを入力:

| 項目 | 設定値 | 備考 |
|---|---|---|
| Cloud Provider | `CNV`（推奨） | 安い・速い（SNO で約5分）。AWS は AWS 連携が必要な場合のみ |
| Activity | `Practice / Enablement` | |
| Purpose | `Conduct internal training/enablement` | |
| Salesforce IDs | — | 48時間以内に提供でも可 |
| cluster_size | `sno` | 最小構成で十分 |
| OpenShift Version | `4.22` | デフォルトのまま |
| Select Base Workloads | チェックなし | 必要に応じて Virtualization / AI / AAP を選択可 |
| Users | チェックなし | |
| **GitOps - Existing Gitops Repo?** | **チェックあり** | |
| **GitOps - Private GitOps repo?** | **チェックあり** | private リポジトリのため |
| **GitOps access key** | **GitHub PAT を入力** | 下記「PAT の作成手順」参照 |
| GitOps Repo URL | `https://github.com/field-sourced-content-wg/fsc-guide-env.git` | |
| GitOps Branch | `main` | |
| GitOps Path | `helm` | このリポジトリは `helm` 直下にチャートがあるため。FSC テンプレートの場合は `examples/helm` |
| **Deploy Showroom?** | **チェックあり** | ルートの `site.yml` / `content/` からガイドをデプロイ |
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
3. **OpenShift コンソールにログイン**: 表示された Console URL（`https://console-openshift-console.apps.cluster-xxxxx...` の形式）に Username でログイン
   > **注意**: API URL（`https://api.cluster-xxxxx...`）ではなく **Console URL** を開いてください。API URL を開くと JSON が表示されるだけです。
4. **ArgoCD UI の URL を確認**: Console URL からクラスタドメインを読み取り、以下の形式で ArgoCD URL を組み立てる
   ```
   https://openshift-gitops-server-openshift-gitops.apps.<クラスタドメイン>
   ```
   例: Console URL が `https://console-openshift-console.apps.cluster-xxxxx.dyn.redhatworkshops.io` の場合
   → `apps.` 以降がクラスタドメイン → ArgoCD URL は:
   ```
   https://openshift-gitops-server-openshift-gitops.apps.cluster-xxxxx.dyn.redhatworkshops.io
   ```
   または、OpenShift コンソールの左上 **アプリケーションメニュー（3x3 のグリッドアイコン）** → **OpenShift GitOps** → **Cluster Argo CD** からも開けます。
5. **ArgoCD にログイン**: ArgoCD の画面で「**Log in via OpenShift**」をクリックし、OpenShift と同じ認証情報（RHDP から提供された Username / Password）でログイン
6. **Application を確認**: 以下が `Synced` + `Healthy` になっていれば成功
   - `field-content` — 親 Application（App of Apps）
   - `field-content-hello-world` — サンプルアプリ
   - （Deploy Showroom? ON 時）プラットフォーム側の Showroom Application
7. **Showroom にアクセス**: オーダー詳細の Showroom リンク、または OpenShift の Route（`showroom` プロジェクト）

> **注意**: ArgoCD Application は RHDP が自動作成します。ガイドは **Deploy Showroom?** でプラットフォームがデプロイします（Helm `components.showroom` は `false`）。

### 確認ポイント

- [ ] ArgoCD で workload Application が `Synced` + `Healthy`
- [ ] Showroom にブラウザでアクセスでき、サイドバーにガイドページが表示される
- [ ] Hello World アプリが動作している

## 関連リポジトリ

| リポジトリ | 内容 |
|---|---|
| fsc-guide-env（このリポジトリ） | 環境定義（Helm）+ ガイド（ルート） |
| [fsc-guide-showroom](https://github.com/field-sourced-content-wg/fsc-guide-showroom) | 旧ガイド専用リポ（統合元） |
