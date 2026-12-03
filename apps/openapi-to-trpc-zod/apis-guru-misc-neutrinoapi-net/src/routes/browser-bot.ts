import { initTRPC, TRPCError } from '@trpc/server'
import { BrowserBotResponseSchema } from '../components'

const t = initTRPC.create()

export const browserBotRouter = t.router({
  postBrowserBot: t.procedure.output(BrowserBotResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
