import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConfigRuleNames: z
        .intersection(
          ConfigRuleNamesSchema,
          z
            .any()
            .meta({
              description:
                'The name of the Config managed rules for which you want status information. If you do not specify any names, Config returns status information for all Config managed rules that you use.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeConfigRuleEvaluationStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
