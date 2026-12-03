import { initTRPC } from '@trpc/server'
import { snapshotsRouter } from './snapshots'

const t = initTRPC.create()

export const appRouter = t.router({ snapshots: snapshotsRouter })
