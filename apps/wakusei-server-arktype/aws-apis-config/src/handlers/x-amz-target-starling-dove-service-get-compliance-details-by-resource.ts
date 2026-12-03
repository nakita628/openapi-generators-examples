import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BaseResourceIdSchema,
  ComplianceTypesSchema,
  GetComplianceDetailsByResourceResponseSchema,
  ResourceEvaluationIdSchema,
  StringWithCharLimit256Schema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetComplianceDetailsByResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource',
    description:
      'Returns the evaluation results for the specified Amazon Web Services resource. The results indicate which Config rules were used to evaluate the resource, when each rule was last invoked, and whether the resource complies with each rule.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      'ResourceType?': type(StringWithCharLimit256Schema).and(
        type('unknown').describe(
          'The type of the Amazon Web Services resource for which you want compliance information.',
        ),
      ),
      'ResourceId?': type(BaseResourceIdSchema).and(
        type('unknown').describe(
          'The ID of the Amazon Web Services resource for which you want compliance information.',
        ),
      ),
      'ComplianceTypes?': type(ComplianceTypesSchema).and(
        type('unknown').describe(
          '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
        ),
      ),
      'ResourceEvaluationId?': type(ResourceEvaluationIdSchema).and(
        type('unknown').describe(
          '<p>The unique ID of Amazon Web Services resource execution for which you want to retrieve evaluation results. </p> <note> <p>You need to only provide either a <code>ResourceEvaluationID</code> or a <code>ResourceID </code>and <code>ResourceType</code>.</p> </note>',
        ),
      ),
    }),
  )
  .output(GetComplianceDetailsByResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
