import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteFleetResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteFleetRouter = t.router({
  postDeleteFleet: t.procedure
    .input(
      z.object({
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      }),
    )
    .output(DeleteFleetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
