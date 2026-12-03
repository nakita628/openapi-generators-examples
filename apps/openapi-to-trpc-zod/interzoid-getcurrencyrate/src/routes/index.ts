import { initTRPC } from '@trpc/server'
import { getcurrencyrateRouter } from './getcurrencyrate'

const t = initTRPC.create()

export const appRouter = t.router({ getcurrencyrate: getcurrencyrateRouter })
