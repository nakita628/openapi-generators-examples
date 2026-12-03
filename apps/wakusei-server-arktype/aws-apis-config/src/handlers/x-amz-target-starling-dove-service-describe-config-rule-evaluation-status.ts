import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConfigRuleNamesSchema,
  DescribeConfigRuleEvaluationStatusResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus',
    description:
      'Returns status information for each of your Config managed rules. The status includes information such as the last time Config invoked the rule, the last time Config failed to invoke the rule, and the related error for the last failure.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      'ConfigRuleNames?': type(ConfigRuleNamesSchema).and(
        type('unknown').describe(
          'The name of the Config managed rules for which you want status information. If you do not specify any names, Config returns status information for all Config managed rules that you use.',
        ),
      ),
    }),
  )
  .output(DescribeConfigRuleEvaluationStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
