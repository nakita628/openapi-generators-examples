import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const describeSimulationJobRouter = t.router({
  postDescribeSimulationJob: t.procedure
    .input(
      v.object({
        job: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (ARN) of the simulation job to be described.'),
        ),
      }),
    )
    .output(DescribeSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
