import { initTRPC } from '@trpc/server'
import { convertcurrencyRouter } from './convertcurrency'

const t = initTRPC.create()

export const appRouter = t.router({ convertcurrency: convertcurrencyRouter })
