import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WebhookInfoSchema } from '../components'

const t = initTRPC.create()

export const getWebhookInfoRouter = t.router({
  postGetWebhookInfo: t.procedure
    .output(z.object({ ok: z.boolean().default(true), result: WebhookInfoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
