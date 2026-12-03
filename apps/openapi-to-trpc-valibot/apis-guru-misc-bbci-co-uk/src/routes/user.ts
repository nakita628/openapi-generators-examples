import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserPurchases: t.procedure
    .input(v.object({ identity_cookie: v.number() }))
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserRecommendations: t.procedure
    .input(v.object({ identity_cookie: v.number() }))
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWatching: t.procedure
    .input(v.object({ identity_cookie: v.number() }))
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
