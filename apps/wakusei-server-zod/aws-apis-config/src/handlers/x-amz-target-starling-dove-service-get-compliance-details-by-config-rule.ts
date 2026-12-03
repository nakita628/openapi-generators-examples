import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ComplianceTypesSchema,
  GetComplianceDetailsByConfigRuleResponseSchema,
  StringWithCharLimit64Schema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule',
    description:
      'Returns the evaluation results for the specified Config rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConfigRuleName: z.intersection(
        StringWithCharLimit64Schema,
        z
          .any()
          .meta({
            description: 'The name of the Config rule for which you want compliance information.',
          }),
      ),
      ComplianceTypes: z
        .intersection(
          ComplianceTypesSchema,
          z
            .any()
            .meta({
              description:
                '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetComplianceDetailsByConfigRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
