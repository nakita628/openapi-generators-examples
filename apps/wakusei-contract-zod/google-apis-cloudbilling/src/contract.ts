import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CostScenarioSchema,
  EstimateCostScenarioForBillingAccountResponseSchema,
  EstimateCostScenarioWithListPriceResponseSchema,
} from './components'

export const contract = {
  postV1betaBillingAccountEstimateCostScenario: oc
    .route({
      method: 'POST',
      path: '/v1beta/{billingAccount}:estimateCostScenario',
      tags: ['billingAccounts'],
      description:
        'Use custom pricing in the estimate, using a `CostScenario` with a defined `billingAccount`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        billingAccount: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        costScenario: CostScenarioSchema.exactOptional(),
      }),
    )
    .output(EstimateCostScenarioForBillingAccountResponseSchema),
  postV1betaEstimateCostScenario: oc
    .route({
      method: 'POST',
      path: '/v1beta:estimateCostScenario',
      tags: ['v1beta'],
      description:
        'Estimate list prices using a `CostScenario` without a defined `billingAccount`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        costScenario: CostScenarioSchema.exactOptional(),
      }),
    )
    .output(EstimateCostScenarioWithListPriceResponseSchema),
}
