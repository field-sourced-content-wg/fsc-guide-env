# FSC Guide Environment (Helm)

[日本語](README.md) | **English**

This directory contains the **workloads (Helm)** for the FSC guide workshop.
The guide itself (Showroom / Antora) lives at the repository **root**: `site.yml` / `ui-config.yml` / `content/` (see the [root README](../README.en.md)).

## Components

| Component | State | Purpose |
|---|---|---|
| Showroom (Helm) | `enabled: false` | Not used. The guide is deployed from the root via **Deploy Showroom?** |
| Hello World | `enabled: true` | Sample app (smoke test + hands-on material) |
| Operator (Web Terminal) | `enabled: false` | Enable when needed |

## How to deploy

### Before you deploy

| Item | Recommended | Reason |
|---|---|---|
| Visibility of this repository | **public** | The ordering steps for this guide environment assume a public repository (no PAT needed) |

If you make your own fork or demo repository **private**, see "Creating a PAT" below.

### Order from RHDP

1. Go to https://demo.redhat.com
2. Select "**Field Sourced Content - OpenShift (Shared Clusters)**"
   ("Dedicated Clusters" is also available, but this sample uses Shared)
3. Fill in the form as follows:

| Field | Value | Notes |
|---|---|---|
| Cloud Provider | `CNV` (recommended) | Cheap and fast (about 5 minutes with SNO). Use AWS only if you need AWS integration |
| Activity | `Practice / Enablement` | |
| Purpose | `Conduct internal training/enablement` | |
| Salesforce IDs | — | Can be provided within 48 hours |
| cluster_size | `sno` | The minimum size is enough |
| OpenShift Version | `4.22` | Keep the default |
| Select Base Workloads | Unchecked | Select Virtualization / AI / AAP if needed |
| Users | Unchecked | |
| **GitOps - Existing Gitops Repo?** | **Checked** | |
| GitOps - Private GitOps repo? | Unchecked | When this repository is public. If private, check it and enter a PAT |
| GitOps Repo URL | `https://github.com/field-sourced-content-wg/fsc-guide-env.git` | The guide is in the same repository |
| GitOps Branch | `main` | |
| GitOps Path | `helm` | The chart is in this directory. The official template uses `examples/helm` |
| **Deploy Showroom?** | **Checked** | Deploys the guide from the root `site.yml` / `content/` |
| AI/LLM Configuration | Unchecked | Not needed (enable only if you want to try LiteMaaS) |
| Auto-stop | Any | |
| Auto-destroy | Any | Keep it short to control costs |

### Creating a PAT (private repositories)

For reference when you make your own demo repository or fork **private**. Not needed when you order with this repository left public.

1. Go to https://github.com/settings/tokens
2. Click "**Generate new token (classic)**"
3. Set the following:
   - Note: `RHDP FSC` (any)
   - Expiration: the period you need (shorter is recommended)
   - Scopes: check `repo` (required to clone a private repository)
4. Click "**Generate token**"
5. Copy the generated token and paste it into "GitOps access key" in RHDP (shown when **Private GitOps repo?** is ON)

> **Note**: The token is shown only once. If you lose it, regenerate it.
> When the token expires, RHDP can no longer access the repository, so keep an eye on the expiration date.

### After you order

1. **Wait for the email**: Wait until RHDP sends the environment details by email (usually 15–30 minutes)
2. **Check the RHDP dashboard**: Open the environment details from the link in the email, or from "Services" on https://demo.redhat.com
   - Confirm that Status is `Running`
   - The OpenShift Console URL, API URL, and Username are shown
3. **Log in to the OpenShift console**: Open the Console URL shown (in the form `https://console-openshift-console.apps.cluster-xxxxx...`) and log in with the Username
   > **Note**: Open the **Console URL**, not the API URL (`https://api.cluster-xxxxx...`). The API URL only shows JSON.
4. **Find the Argo CD UI URL**: Read the cluster domain from the Console URL and build the Argo CD URL in the following form
   ```
   https://openshift-gitops-server-openshift-gitops.apps.<cluster-domain>
   ```
   Example: if the Console URL is `https://console-openshift-console.apps.cluster-xxxxx.dyn.redhatworkshops.io`,
   the part after `apps.` is the cluster domain, so the Argo CD URL is:
   ```
   https://openshift-gitops-server-openshift-gitops.apps.cluster-xxxxx.dyn.redhatworkshops.io
   ```
   You can also open it from the **application launcher (the 3x3 grid icon)** at the top of the OpenShift console → **OpenShift GitOps** → **Cluster Argo CD**.
5. **Log in to Argo CD**: Click "**Log in via OpenShift**" and log in with the same credentials as OpenShift
6. **Check the Applications**: Success if the following are `Synced` + `Healthy`
   - `field-content` — parent Application (App of Apps)
   - `field-content-hello-world` — sample app
   - (When Deploy Showroom? is ON) the platform-side Showroom
7. **Open Showroom**: Use the Showroom link in the order details, or the OpenShift Route (in the `showroom` project)

> **Note**: RHDP creates the Argo CD Applications automatically. The guide is deployed with **Deploy Showroom?**.

### Checkpoints

- [ ] The workload Applications are `Synced` + `Healthy` in Argo CD
- [ ] You can open Showroom in a browser, and the guide pages appear in the sidebar
- [ ] The Hello World app is running

## Related repositories

| Repository | Contents |
|---|---|
| [fsc-guide-env](https://github.com/field-sourced-content-wg/fsc-guide-env) (this repository) | Environment definition (`helm/`) + guide (root) |
| [field-sourced-content-template](https://github.com/rhpds/field-sourced-content-template) | Official template (Helm / Ansible) |
