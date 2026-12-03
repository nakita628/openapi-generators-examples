import { initTRPC } from '@trpc/server'
import { gamesRouter } from './games'

const t = initTRPC.create()

export const appRouter = t.router({ games: gamesRouter })
