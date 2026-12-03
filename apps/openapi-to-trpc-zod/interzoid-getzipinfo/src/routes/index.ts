import { initTRPC } from '@trpc/server'
import { getzipcodeinfoRouter } from './getzipcodeinfo'

const t = initTRPC.create()

export const appRouter = t.router({ getzipcodeinfo: getzipcodeinfoRouter })
