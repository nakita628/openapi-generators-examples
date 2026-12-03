import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, BatchDescribeSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const batchDescribeSimulationJobRouter = t.router({
  postBatchDescribeSimulationJob: t.procedure
    .input(
      z.object({
        jobs: z
          .array(ArnSchema)
          .min(1)
          .max(100)
          .meta({
            description: 'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
          }),
      }),
    )
    .output(BatchDescribeSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
