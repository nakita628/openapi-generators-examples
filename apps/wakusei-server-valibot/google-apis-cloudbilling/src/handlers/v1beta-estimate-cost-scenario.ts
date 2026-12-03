import { os } from '@orpc/server'
import * as v from 'valibot'
import { CostScenarioSchema, EstimateCostScenarioWithListPriceResponseSchema } from '../components'

export const postV1betaEstimateCostScenario = os
  .route({
    method: 'POST',
    path: '/v1beta:estimateCostScenario',
    tags: ['v1beta'],
    description: 'Estimate list prices using a `CostScenario` without a defined `billingAccount`.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      costScenario: v.optional(CostScenarioSchema),
    }),
  )
  .output(EstimateCostScenarioWithListPriceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
