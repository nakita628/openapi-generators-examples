import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BrowserBotResponseSchema } from '../components'

const t = initTRPC.create()

export const browserBotRouter = t.router({
  postBrowserBot: t.procedure
    .output(Schema.toStandardSchemaV1(BrowserBotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
