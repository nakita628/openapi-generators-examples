import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociationExecutionIdSchema,
  AssociationExecutionTargetsFilterListSchema,
  AssociationIdSchema,
  DescribeAssociationExecutionTargetsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAssociationExecutionTargetsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAssociationExecutionTargets: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AssociationId: v.intersect([
          AssociationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The association ID that includes the execution for which you want to view details.',
            ),
          ),
        ]),
        ExecutionId: v.intersect([
          AssociationExecutionIdSchema,
          v.pipe(v.any(), v.description('The execution ID for which you want to view details.')),
        ]),
        Filters: v.optional(
          v.intersect([
            AssociationExecutionTargetsFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Filters for the request. You can specify the following filters and values.</p> <p>Status (EQUAL)</p> <p>ResourceId (EQUAL)</p> <p>ResourceType (EQUAL)</p>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeAssociationExecutionTargetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
