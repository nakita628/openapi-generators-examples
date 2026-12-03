import { initTRPC } from '@trpc/server'
import { checkSpellingRouter } from './check-spelling'

const t = initTRPC.create()

export const appRouter = t.router({ checkSpelling: checkSpellingRouter })
