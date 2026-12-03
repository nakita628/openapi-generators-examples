import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseResourceIdSchema,
  ComplianceTypesSchema,
  GetComplianceDetailsByResourceResponseSchema,
  ResourceEvaluationIdSchema,
  StringWithCharLimit256Schema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetComplianceDetailsByResource: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.string(),
          ResourceType: v.intersect([
            StringWithCharLimit256Schema,
            v.pipe(
              v.any(),
              v.description(
                'The type of the Amazon Web Services resource for which you want compliance information.',
              ),
            ),
          ]),
          ResourceId: v.intersect([
            BaseResourceIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ID of the Amazon Web Services resource for which you want compliance information.',
              ),
            ),
          ]),
          ComplianceTypes: v.intersect([
            ComplianceTypesSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
              ),
            ),
          ]),
          ResourceEvaluationId: v.intersect([
            ResourceEvaluationIdSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The unique ID of Amazon Web Services resource execution for which you want to retrieve evaluation results. </p> <note> <p>You need to only provide either a <code>ResourceEvaluationID</code> or a <code>ResourceID </code>and <code>ResourceType</code>.</p> </note>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(GetComplianceDetailsByResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
