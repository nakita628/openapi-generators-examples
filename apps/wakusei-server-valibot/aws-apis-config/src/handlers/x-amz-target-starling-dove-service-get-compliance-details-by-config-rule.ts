import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConfigRuleName: v.intersect([
        StringWithCharLimit64Schema,
        v.pipe(
          v.any(),
          v.description('The name of the Config rule for which you want compliance information.'),
        ),
      ]),
      ComplianceTypes: v.optional(
        v.intersect([
          ComplianceTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetComplianceDetailsByConfigRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
