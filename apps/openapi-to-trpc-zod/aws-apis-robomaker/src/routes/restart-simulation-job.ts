import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RestartSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const restartSimulationJobRouter = t.router({
  postRestartSimulationJob: t.procedure
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
      }),
    )
    .output(RestartSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
