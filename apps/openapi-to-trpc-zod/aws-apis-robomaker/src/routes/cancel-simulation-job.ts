import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CancelSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelSimulationJobRouter = t.router({
  postCancelSimulationJob: t.procedure
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The simulation job ARN to cancel.' }),
      }),
    )
    .output(CancelSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
