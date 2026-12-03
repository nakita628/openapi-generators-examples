import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WebhookInfoSchema } from '../components'

const t = initTRPC.create()

export const getWebhookInfoRouter = t.router({
  postGetWebhookInfo: t.procedure
    .output(v.object({ ok: v.optional(v.boolean(), true), result: WebhookInfoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
