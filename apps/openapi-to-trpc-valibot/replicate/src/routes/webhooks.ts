import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooksDefaultSecret: t.procedure
    .output(v.partial(v.object({ key: v.pipe(v.string(), v.description('The signing secret.')) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
