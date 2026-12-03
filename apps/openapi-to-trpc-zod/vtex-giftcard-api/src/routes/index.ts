import { initTRPC } from '@trpc/server'
import { giftcardsRouter } from './giftcards'

const t = initTRPC.create()

export const appRouter = t.router({ giftcards: giftcardsRouter })
