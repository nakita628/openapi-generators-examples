import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooksIntegrationIdToken: t.procedure
    .input(v.object({ integrationId: v.string(), token: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooksIntegrationIdToken: t.procedure
    .input(
      v.object({
        integrationId: v.string(),
        token: v.string(),
        text: v.pipe(v.string(), v.description('The message text to post.')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
