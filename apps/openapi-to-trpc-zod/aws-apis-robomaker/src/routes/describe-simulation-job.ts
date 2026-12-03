import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const describeSimulationJobRouter = t.router({
  postDescribeSimulationJob: t.procedure
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the simulation job to be described.',
          }),
      }),
    )
    .output(DescribeSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
