import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const applicationRouter = t.router({
  getApplicationAppIdEnvironment: t.procedure
    .input(v.object({ appId: v.string(), token: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationAppIdEnvironment: t.procedure
    .input(v.object({ appId: v.string(), token: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
