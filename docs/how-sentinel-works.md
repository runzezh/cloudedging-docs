---
sidebar_position: 3
sidebar_label: Sentinel recommendations
description: Read Sentinel evidence, distinguish paid options from included features and understand unavailable findings.
---

# How Sentinel Works

Sentinel reviews Cloudflare configuration and plan options using available account, workload and traffic evidence. Open [Recommendations](https://app.cloudedging.biz/recommendations) and select **View Recommendation Evidence** to see why a finding appeared.

## Configuration recommendations

A configuration review asks whether a feature fits your workload. Some features may already be included in your plan. Others add usage charges. For example, an API workload can prompt a review of API Shield endpoint management and schema validation. Check existing coverage and plan limits first.

### Cache example

Suppose a site misses cache on **48% of requests** and sends an estimated **2 TB per month** from its origin. Cache Reserve is off. These are illustrative figures.

1. Check which requests miss cache. Personalized responses may need to reach the origin every time.
2. Identify the repeated, cacheable downloads. Estimate what those bytes actually cost under your origin contract.
3. Compare avoidable transfer charges with the additional storage and operations charges. If transfer is already included, keeping the current configuration may be cheaper.

A request miss rate alone cannot tell you what fraction of bytes you could avoid. A configuration finding can be useful without a dollar estimate.

## Plan recommendations

A plan review asks whether usage justifies a different subscription. For example, Sentinel can flag repeated high Workers request volume when a paid Workers subscription is confirmed absent. Check the observation period, whether the traffic will recur and the cost of alternatives before upgrading.

## Reviewing recommendations

| Action | Result |
| --- | --- |
| **Request Configuration Review** | Records a request to discuss the proposed setting. |
| **Request Upgrade Discussion** | Records interest in reviewing a plan or subscription with CloudEdging. |
| **Reject** and **Confirm Reject** | Declines this recommendation. A later review can surface it again if the conditions still apply. |

**Approved** means your request was recorded. It does not activate a service, change your plan, deploy a Worker or route traffic. If a request was made by mistake, [contact CloudEdging](mailto:org@cloudedging.biz) before proceeding.

## Why a finding may be unavailable

- **No recommendations yet.** Evidence may be incomplete, no condition may match, or a review may still be pending. Check [analytics access](./getting-started.md#connect-analytics) and the workload details. An empty list is not an all-clear.
- **Product information needs review.** Pending advice about a specific product requires a current review of that product. Eligibility is checked again when you submit. If the information has changed, refresh the list and wait for a fresh review.
- **Expired.** Request a new assessment before acting on old advice.

## Redundant spend detection

Cross-provider replacement recommendations are unavailable in this release. Use [Intelligence](./compare-compute.md) to compare public compute prices. A lower list price alone does not establish that two services can replace each other or predict your savings.

## What Sentinel doesn't do (yet)

Sentinel does not execute migrations, change plans automatically or authorize a deployment. See [Deploy Shield.js](./deploy-shield.md) for the separate Shield.js workflow.
