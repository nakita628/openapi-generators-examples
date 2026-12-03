import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RouteResponseSchema } from '../components'

const t = initTRPC.create()

export const matchRouter = t.router({
  postMatch: t.procedure
    .input(z.object({ gps_accuracy: z.int().exactOptional(), vehicle: z.string().exactOptional() }))
    .output(RouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
