import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeSimulationJobBatchResponseSchema } from '../components'

const t = initTRPC.create()

export const describeSimulationJobBatchRouter = t.router({
  postDescribeSimulationJobBatch: t.procedure
    .input(
      z.object({
        batch: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The id of the batch to describe.' }),
      }),
    )
    .output(DescribeSimulationJobBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
