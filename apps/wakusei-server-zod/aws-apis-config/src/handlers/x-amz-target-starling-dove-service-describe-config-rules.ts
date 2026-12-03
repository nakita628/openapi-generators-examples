import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigRuleNamesSchema,
  DescribeConfigRulesFiltersSchema,
  DescribeConfigRulesResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeConfigRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeConfigRules',
    description: 'Returns details about your Config rules.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      ConfigRuleNames: z
        .intersection(
          ConfigRuleNamesSchema,
          z
            .any()
            .meta({
              description:
                'The names of the Config rules for which you want details. If you do not specify any names, Config returns details for all your rules.',
            }),
        )
        .exactOptional(),
      Filters: z
        .intersection(
          DescribeConfigRulesFiltersSchema,
          z
            .any()
            .meta({
              description:
                'Returns a list of Detective or Proactive Config rules. By default, this API returns an unfiltered list. For more information on Detective or Proactive Config rules, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config-rules.html"> <b>Evaluation Mode</b> </a> in the Config Developer Guide.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeConfigRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
