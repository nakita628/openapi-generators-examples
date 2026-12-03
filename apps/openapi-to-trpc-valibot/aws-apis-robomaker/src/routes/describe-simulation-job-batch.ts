import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeSimulationJobBatchResponseSchema } from '../components'

const t = initTRPC.create()

export const describeSimulationJobBatchRouter = t.router({
  postDescribeSimulationJobBatch: t.procedure
    .input(
      v.object({
        batch: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The id of the batch to describe.'),
        ),
      }),
    )
    .output(DescribeSimulationJobBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
