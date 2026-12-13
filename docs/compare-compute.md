---
sidebar_position: 4
sidebar_label: Compare compute
description: Use Intelligence to compare compute list prices by region, CPU and memory, then check the costs the comparison leaves out.
---

# Compare compute prices

Use [Intelligence](https://app.cloudedging.biz/intelligence) to shortlist instances for a workload. The comparison uses public list prices. Your invoice depends on usage, contract terms and other services.

## Run a comparison

1. Open **Cross-Provider Compute Compare** and choose a **Region Zone** near your users. A region group can include different cities, so check each result’s location.
2. Set **Min vCPU** and **Min RAM (GB)**. For example, select **AP Northeast (Tokyo)**, **2** vCPUs and **4** GB of RAM.
3. Select **Compare**. Check the actual CPU and memory in each row. Two instances above the same minimum can have different capacities.
4. Compare hourly prices for short jobs and monthly estimates for continuously running services. A dash or **no data** means the price is unavailable. Leave it out of the comparison.

## Check the total cost

Suppose two offers meet your requirements. These fictional monthly figures show why the cheaper instance can cost more overall.

| Monthly cost | Current service | Alternative |
| --- | ---: | ---: |
| Compute after discounts | $80 | $60 |
| Transfer after allowances | $5 | $35 |
| **Total** | **$85** | **$95** |

The alternative saves $20 on compute but adds $30 in transfer fees. Keeping the current service saves $10 per month under these assumptions.

Use your own invoices and quotes for discounts, included traffic and committed spend. Add storage, support and migration costs where they differ. Verify performance with the same workload before making a purchase.

## Check inventory coverage

[Resources](https://app.cloudedging.biz/resources) shows the infrastructure on file for your account. Compare it with your provider inventory before estimating a whole project. A missing resource can still incur charges.

[Read how Sentinel reviews Cloudflare plans](./how-sentinel-works.md#plan-recommendations) if your decision concerns an existing Cloudflare subscription.
