import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteFleetResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteFleetRouter = t.router({
  postDeleteFleet: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      }),
    )
    .output(DeleteFleetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
