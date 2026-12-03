import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      billingAccount: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'costScenario?': CostScenarioSchema,
    }),
  )
  .output(EstimateCostScenarioForBillingAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
