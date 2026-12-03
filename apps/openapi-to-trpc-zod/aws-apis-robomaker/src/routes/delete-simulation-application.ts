import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteSimulationApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteSimulationApplicationRouter = t.router({
  postDeleteSimulationApplication: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The application information for the simulation application to delete.',
          }),
        applicationVersion: z
          .string()
          .regex(/(\$LATEST)|[0-9]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The version of the simulation application to delete.' })
          .exactOptional(),
      }),
    )
    .output(DeleteSimulationApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
