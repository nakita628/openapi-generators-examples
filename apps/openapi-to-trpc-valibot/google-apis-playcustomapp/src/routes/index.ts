import { initTRPC } from '@trpc/server'
import { playcustomappRouter } from './playcustomapp'

const t = initTRPC.create()

export const appRouter = t.router({ playcustomapp: playcustomappRouter })
