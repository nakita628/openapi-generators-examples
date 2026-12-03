import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RouteResponseSchema } from '../components'

const t = initTRPC.create()

export const matchRouter = t.router({
  postMatch: t.procedure
    .input(
      v.partial(v.object({ gps_accuracy: v.pipe(v.number(), v.integer()), vehicle: v.string() })),
    )
    .output(RouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
