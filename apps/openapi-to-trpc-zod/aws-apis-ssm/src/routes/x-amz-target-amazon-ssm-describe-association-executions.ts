import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociationExecutionFilterListSchema,
  AssociationIdSchema,
  DescribeAssociationExecutionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAssociationExecutionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAssociationExecutions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AssociationId: z.intersection(
          AssociationIdSchema,
          z
            .any()
            .meta({
              description:
                'The association ID for which you want to view execution history details.',
            }),
        ),
        Filters: z
          .intersection(
            AssociationExecutionFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeAssociationExecutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
