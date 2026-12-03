import { initTRPC } from '@trpc/server'
import { reisezentrenRouter } from './reisezentren'

const t = initTRPC.create()

export const appRouter = t.router({ reisezentren: reisezentrenRouter })
