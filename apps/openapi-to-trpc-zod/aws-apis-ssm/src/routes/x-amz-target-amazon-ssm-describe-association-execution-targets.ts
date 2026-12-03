import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AssociationId: z.intersection(
          AssociationIdSchema,
          z
            .any()
            .meta({
              description:
                'The association ID that includes the execution for which you want to view details.',
            }),
        ),
        ExecutionId: z.intersection(
          AssociationExecutionIdSchema,
          z.any().meta({ description: 'The execution ID for which you want to view details.' }),
        ),
        Filters: z
          .intersection(
            AssociationExecutionTargetsFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters for the request. You can specify the following filters and values.</p> <p>Status (EQUAL)</p> <p>ResourceId (EQUAL)</p> <p>ResourceType (EQUAL)</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeAssociationExecutionTargetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
