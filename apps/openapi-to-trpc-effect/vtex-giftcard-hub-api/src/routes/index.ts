import { initTRPC } from '@trpc/server'
import { giftcardprovidersRouter } from './giftcardproviders'

const t = initTRPC.create()

export const appRouter = t.router({ giftcardproviders: giftcardprovidersRouter })
