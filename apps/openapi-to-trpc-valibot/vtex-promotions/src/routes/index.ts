import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { priceSheetRouter } from './price-sheet'
import { pubRouter } from './pub'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, priceSheet: priceSheetRouter, pub: pubRouter })
