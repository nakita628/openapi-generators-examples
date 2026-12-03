import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, DescribeObjectsOutputSchema, IdListSchema, IdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineDescribeObjectsRouter = t.router({
  postXAmzTargetDataPipelineDescribeObjects: t.procedure
    .input(
      v.object({
        marker: v.optional(v.string()),
        pipelineId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the pipeline that contains the object definitions.'),
          ),
        ]),
        objectIds: v.intersect([
          IdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IDs of the pipeline objects that contain the definitions to be described. You can pass as many as 25 identifiers in a single call to <code>DescribeObjects</code>.',
            ),
          ),
        ]),
        evaluateExpressions: v.optional(
          v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Indicates whether any expressions in the object should be evaluated when the object descriptions are returned.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeObjectsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
