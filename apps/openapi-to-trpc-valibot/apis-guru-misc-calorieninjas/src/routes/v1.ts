import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Nutrition: t.procedure
    .input(v.object({ query: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1500)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
