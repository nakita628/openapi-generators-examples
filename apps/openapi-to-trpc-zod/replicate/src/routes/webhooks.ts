import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooksDefaultSecret: t.procedure
    .output(
      z.object({ key: z.string().meta({ description: 'The signing secret.' }).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
