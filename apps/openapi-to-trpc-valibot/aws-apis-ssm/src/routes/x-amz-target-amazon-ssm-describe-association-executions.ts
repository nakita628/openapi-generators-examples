import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociationExecutionFilterListSchema,
  AssociationIdSchema,
  DescribeAssociationExecutionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAssociationExecutionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAssociationExecutions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AssociationId: v.intersect([
          AssociationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The association ID for which you want to view execution history details.',
            ),
          ),
        ]),
        Filters: v.optional(
          v.intersect([
            AssociationExecutionFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeAssociationExecutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
