import { initTRPC } from '@trpc/server'
import { exudeRouter } from './exude'

const t = initTRPC.create()

export const appRouter = t.router({ exude: exudeRouter })
