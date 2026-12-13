---
sidebar_position: 5
sidebar_label: Deploy Shield.js
description: Check the Shield.js deployment target, verify a Worker and restore traffic if a production change fails.
---

# Deploy Shield.js

Shield.js runs in your Cloudflare account. You need [deployment permissions](./getting-started.md#shieldjs-deployment-permissions). A Sentinel review request does not deploy anything.

## Choose a target

1. In [Deploy](https://app.cloudedging.biz/deploy), choose an available template. Review the resources listed under **Provisions**. A binding connects a Worker to a resource such as KV or R2.
2. Enter the origin and domain. Confirm which hostname should receive traffic and which server should answer origin requests.
3. Choose **Review & Configure**. In **Review & Deploy**, check the template, **Bindings** and **Type** before continuing.

:::danger[Check the final Type]
A blank zone can use the saved account zone. For a test, continue only when **Type** shows **Staging**. If you see **Production**, select **Back**. Use a separate test account or [contact support](mailto:org@cloudedging.biz) if you cannot obtain a staging target.
:::

## Verify a staging deployment

Staging can create billable resources. Select **Deploy Now** only after confirming your target and the resources the template needs.

1. Check the deployment status in [Dashboard](https://app.cloudedging.biz/dashboard) or **Your Deployments** in Deploy.
2. Visit the staging URL and request a known public page. Compare the response status and content with the expected origin response.
3. Check the relevant application flows. For a storefront, verify that the product page shows the expected price and that each test user sees only their own cart.
4. Compare latency under similar conditions, including location and cache state. Missing measurements cannot establish an improvement.

## Plan a production change

Record the existing hostname, route pattern, Worker and version. Confirm who can restore them. Repeat the target checks for production and verify the live hostname after deployment.

If users see errors or unexpected content, have the zone owner restore the previous route or Worker version. If the new route was the first one, confirm the fallback origin is ready before removing that route. Repeat the response checks and confirm traffic has recovered.

Revoking a token leaves deployed resources in place. See [disconnecting access](./getting-started.md#disconnect-or-delete-your-account) for cleanup.
