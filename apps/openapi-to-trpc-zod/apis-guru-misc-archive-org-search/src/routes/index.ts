import { initTRPC } from '@trpc/server'
import { searchRouter } from './search'

const t = initTRPC.create()

export const appRouter = t.router({ search: searchRouter })
