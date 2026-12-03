import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema, DescribeObjectsOutputSchema, IdListSchema, IdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineDescribeObjectsRouter = t.router({
  postXAmzTargetDataPipelineDescribeObjects: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        pipelineId: z.intersection(
          IdSchema,
          z
            .any()
            .meta({ description: 'The ID of the pipeline that contains the object definitions.' }),
        ),
        objectIds: z.intersection(
          IdListSchema,
          z
            .any()
            .meta({
              description:
                'The IDs of the pipeline objects that contain the definitions to be described. You can pass as many as 25 identifiers in a single call to <code>DescribeObjects</code>.',
            }),
        ),
        evaluateExpressions: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether any expressions in the object should be evaluated when the object descriptions are returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeObjectsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
