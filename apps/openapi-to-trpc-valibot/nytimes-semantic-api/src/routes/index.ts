import { initTRPC } from '@trpc/server'
import { nameRouter } from './name'
import { searchJsonRouter } from './search-json'

const t = initTRPC.create()

export const appRouter = t.router({ name: nameRouter, searchJson: searchJsonRouter })
