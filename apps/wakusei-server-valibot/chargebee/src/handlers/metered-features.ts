import { os } from '@orpc/server'
import * as v from 'valibot'
import { MeterSchema } from '../components'

export const postMeteredFeaturesMeteredFeatureIdReactivateCommand = os
  .route({
    method: 'POST',
    path: '/metered_features/{metered-feature-id}/reactivate_command',
    tags: ['metered_features'],
    summary: 'Reactivate a metered feature',
    description:
      "Restores a previously archived metered feature `status` back to `active`.\n\nThe sample responses show metered features with and without group-by attributes.  \n\n### Prerequisites \\& Constraints\n\n* The metered feature `status` must be `archived`.  \n\n### Impacts\n\n**Metered feature**  \n* The metered feature `status` is changed to `active`.\n* The meter `status` is changed to `active`.\n* The meter's `query` and `column_definitions` remain unchanged. When `query` includes a `GROUP BY` clause, `group_by` also remains unchanged.  \n**Entitlements and subscription entitlements**  \n* New [entitlements](/docs/api/entitlements) and [subscription entitlements](/docs/api/subscription_entitlements) can be created for the feature when it's reactivated.\n",
  })
  .input(v.object({ 'metered-feature-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        meter: v.pipe(
          MeterSchema,
          v.description('Resource object representing the meter for the metered feature.\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeteredFeaturesMeteredFeatureIdDelete = os
  .route({
    method: 'POST',
    path: '/metered_features/{metered-feature-id}/delete',
    tags: ['metered_features'],
    summary: 'Delete a metered feature',
    description:
      "Permanently deletes a metered feature.\n\nThe sample responses show metered features with and without group-by attributes.  \n\n### Prerequisites \\& Constraints\n\n* The metered feature `status` must not be `active`.  \n\n### Impacts\n\n**Entitlements and subscription entitlements**  \nAny [entitlements](/docs/api/entitlements) and [subscription entitlements](/docs/api/subscription_entitlements) defined for the feature are removed.  \n**Feature and meter**  \n* The feature and meter `status` are changed to `deleted`.\n* The response retains the meter's `query` and `column_definitions`. When `query` includes a `GROUP BY` clause, the response also retains `group_by`.\n",
  })
  .input(v.object({ 'metered-feature-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        meter: v.pipe(
          MeterSchema,
          v.description('Resource object representing the meter for the metered feature.\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeteredFeatures = os
  .route({
    method: 'POST',
    path: '/metered_features',
    tags: ['metered_features'],
    summary: 'Create a metered feature',
    description:
      'Creates a metered feature.\n\nUse `query` to define how Chargebee measures usage for the metered feature. The result is a single aggregate across all matching usage events. To report grouped usage, include attributes in a `GROUP BY` clause. Each distinct set of values forms one usage group. These attributes are the metered feature\'s group-by attributes.  \n\n### Use Cases\n\n##### Create a metered feature with grouped usage\n\nUse group-by attributes when customers need to view how usage is distributed across properties such as GPU type and region.\n\nFor example, the following query measures completed GPU hours and groups them by `gpu_type` and `region`:\n\n```sql\nSELECT SUM(hours)\nFROM events\nWHERE status = \'completed\'\nGROUP BY gpu_type, region;\n```\n\nChargebee creates a separate usage group for each distinct set of `gpu_type` and `region` values. For example:\n\n```text\ngpu_type = "h100", region = "us-east"  60 hours\ngpu_type = "a100", region = "eu-west"  40 hours\n```\n\nThese groups can be displayed in [Retrieve usage summary for a subscription](/docs/api/usage_summary/retrieve-usage-summary-for-a-subscription) and [Retrieve usages for an invoice as PDF](/docs/api/usages/retrieve-usages-for-an-invoice-as-pdf). Subscription billing uses the overall aggregate of 100 hours.\n\n**Null and empty group-by attribute values**\n\nChargebee stores usage in the null group in the following cases:\n\n* Usage recorded before the group-by attribute was added to the metered feature\'s `GROUP BY` clause. For example, if `region` is added to the `GROUP BY` clause later, usage recorded before `region` was added belongs to the null group for `region`.\n* Events that do not contain the group-by attribute. For example, an event without `region` belongs to the null group.\n* Events where the group-by attribute is JSON `null`, such as `"region": null`.\n* Events where the attribute is the exact string `"null"`, irrespective of capitalization, such as `"region": "null"`, `"region": "NULL"`, or `"region": "nULL"`.\n\nThe comparison with `"null"` is case-insensitive, but the entire value must match. Chargebee does not remove leading or trailing whitespace. Therefore, `"region": " null"` and `"region": "null "` remain separate string groups.\n\nAn explicit empty string is also kept separate. For example, `"region": ""` belongs to the empty-string group and not the null group.\n',
  })
  .output(
    v.pipe(
      v.object({
        meter: v.pipe(
          MeterSchema,
          v.description('Resource object representing the meter for the metered feature.\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeteredFeaturesMeteredFeatureIdArchiveCommand = os
  .route({
    method: 'POST',
    path: '/metered_features/{metered-feature-id}/archive_command',
    tags: ['metered_features'],
    summary: 'Archive a metered feature',
    description:
      "Archives a metered [feature](/docs/api/metered_features) and its associated [meter](/docs/api/meters).\n\nThe sample responses show metered features with and without group-by attributes.  \n\n### Prerequisites \\& Constraints\n\n* The metered feature must be `active`.  \n\n### Impacts\n\n**Entitlements and subscription entitlements**  \n* New entitlements and subscription entitlements cannot be created for the feature when it's archived.\n* Pre-existing entitlements and subscription entitlements remain effective.  \n**Feature and meter**  \n* The feature and meter `status` are changed to `archived`.\n* The meter's `query` and `column_definitions` remain unchanged. When `query` includes a `GROUP BY` clause, `group_by` also remains unchanged.\n",
  })
  .input(v.object({ 'metered-feature-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        meter: v.pipe(
          MeterSchema,
          v.description('Resource object representing the meter for the metered feature.\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
