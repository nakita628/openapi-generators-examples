import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicLists: t.procedure
    .output(v.array(v.partial(v.object({ uuid: v.string(), name: v.string() }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicSubscription: t.procedure
    .input(
      v.partial(v.object({ name: v.string(), email: v.string(), list_uuids: v.array(v.string()) })),
    )
    .output(v.partial(v.object({ has_optin: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
