import { initTRPC } from '@trpc/server'
import { mediaBridgeRouter } from './media-bridge'

const t = initTRPC.create()

export const appRouter = t.router({ mediaBridge: mediaBridgeRouter })
