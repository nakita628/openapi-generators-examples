import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, BatchDescribeSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const batchDescribeSimulationJobRouter = t.router({
  postBatchDescribeSimulationJob: t.procedure
    .input(
      v.object({
        jobs: v.pipe(
          v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
          v.description('A list of Amazon Resource Names (ARNs) of simulation jobs to describe.'),
        ),
      }),
    )
    .output(BatchDescribeSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
