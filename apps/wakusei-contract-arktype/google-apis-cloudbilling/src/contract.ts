import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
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
    .output(EstimateCostScenarioWithListPriceResponseSchema),
}
