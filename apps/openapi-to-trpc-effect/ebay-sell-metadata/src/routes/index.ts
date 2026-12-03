import { initTRPC } from '@trpc/server'
import { countryRouter } from './country'
import { marketplaceRouter } from './marketplace'

const t = initTRPC.create()

export const appRouter = t.router({ country: countryRouter, marketplace: marketplaceRouter })
