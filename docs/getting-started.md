---
sidebar_position: 2
sidebar_label: Connect Cloudflare
description: Prepare scoped Cloudflare permissions, verify analytics, check the deployment target and disconnect access.
---

# Connect Cloudflare

If you want to see how CloudEdging evaluates a workload before you connect an account, read the [sample recommendation](./how-sentinel-works.md#cache-example). It uses fictional data.

## What you'll need

Use a Cloudflare account and zone you are authorized to manage. [Create a CloudEdging account](https://app.cloudedging.biz/signup) or [sign in](https://app.cloudedging.biz/login). Your CloudEdging plan controls deployment limits. Your Cloudflare plan and subscriptions determine which Cloudflare services you can use.

:::warning[Before you connect]
Shield.js onboarding requests **edit access**. If your policy permits only read access, stop before entering a deployment credential. The optional analytics token cannot replace it.

Choose **API Token**. Avoid the [Global API Key](https://developers.cloudflare.com/fundamentals/api/get-started/keys/). If creating a replacement token fails, CloudEdging can retain the supplied credential in encrypted form, even if you supplied a Global API Key. Never send a credential by email or chat.
:::

## The onboarding flow

1. In Cloudflare, [create a dedicated API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/). Restrict it to the intended account and zones. Match the deployment permissions below.
2. In CloudEdging onboarding, enter your company name and API token. Validate it and check the returned account and zone. Stop if either is wrong.
3. Review the selected zone and optional services. Leave optional services off unless you need them. Choose **Complete Setup**.
4. In **Setup Summary**, check **Shield Token**. **Using provided token** means CloudEdging relies on the credential you supplied.
5. Open **Dashboard** to check the linked account. Use **Settings** to connect analytics separately.

### Shield.js deployment permissions

| Scope | Permission | Purpose |
| --- | --- | --- |
| Account | Workers Scripts · Edit | Publish the Worker |
| Account | Workers KV Storage · Edit | Store Worker configuration |
| Account | Workers R2 Storage · Edit | Access storage for templates and logs |
| Account | Account Settings · Read | Identify the account |
| Zone | Zone · Read | List authorized domains |
| Zone | Zone Settings · Edit | Configure zone settings |
| Zone | Workers Routes · Edit | Bind a Worker to a route |

The AI template may also request edit access for AI Gateway, Workers AI and Vectorize. HTTP request Logpush is optional and requires a supported Enterprise zone and Zone Logs edit access. Check the selected feature before granting additional permissions.

## Connect analytics

In [Settings](https://app.cloudedging.biz/settings) → **Analytics Intelligence**, choose **Scoped Token**. Use a separate token with **Zone → Analytics → Read** on the relevant zone and **Account → Account Analytics → Read** on the account. Select **Connect** and verify **Connected**.

If data is missing, check the selected account, zone, token expiry and both read permissions. A connection can succeed before traffic samples arrive. Missing data does not establish zero usage.

## Check the deployment target

For a test, check **Type** under **Review & Deploy**. A blank zone can use the saved account zone. If the result says **Production**, go back. [Follow the Shield.js deployment guide](./deploy-shield.md) to verify staging before you change traffic.

## Plans and billing

Free supports one active zone and Growth supports ten. [Compare plans](https://cloudedging.biz/#pricing). Check **Settings → Plan & Billing** for the current price and eligibility. A Growth trial requires a card and runs for seven days for eligible accounts. Cancel before it ends to avoid renewal charges. Cloudflare usage is billed separately.

## Disconnect or delete your account

- To stop API access, revoke the dedicated deployment and analytics tokens in Cloudflare. Check for any generated tokens too. Revocation leaves deployed Workers and routes in place.
- To remove a deployment safely, confirm the fallback origin and restore the intended traffic route before removing unused Workers or bindings. Check for other services sharing those resources.
- Review active subscriptions in **Plan & Billing** before deletion. **Settings → Danger Zone → Delete Account** removes the CloudEdging client and deployment records. Treat deletion as irreversible. Check Cloudflare separately for remaining resources and credentials.

## What's next

[Review your recommendations](./how-sentinel-works.md) or [contact support](mailto:org@cloudedging.biz). Include the screen name, approximate time and a redacted error message.
