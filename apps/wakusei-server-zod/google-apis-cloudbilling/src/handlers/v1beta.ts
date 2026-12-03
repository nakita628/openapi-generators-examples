import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CostScenarioSchema,
  EstimateCostScenarioForBillingAccountResponseSchema,
} from '../components'

export const postV1betaBillingAccountEstimateCostScenario = os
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
  .output(EstimateCostScenarioForBillingAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
