import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      NextToken: z.string().exactOptional(),
      ResourceType: z
        .intersection(
          StringWithCharLimit256Schema,
          z
            .any()
            .meta({
              description:
                'The type of the Amazon Web Services resource for which you want compliance information.',
            }),
        )
        .exactOptional(),
      ResourceId: z
        .intersection(
          BaseResourceIdSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the Amazon Web Services resource for which you want compliance information.',
            }),
        )
        .exactOptional(),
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
      ResourceEvaluationId: z
        .intersection(
          ResourceEvaluationIdSchema,
          z
            .any()
            .meta({
              description:
                '<p>The unique ID of Amazon Web Services resource execution for which you want to retrieve evaluation results. </p> <note> <p>You need to only provide either a <code>ResourceEvaluationID</code> or a <code>ResourceID </code>and <code>ResourceType</code>.</p> </note>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetComplianceDetailsByResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
