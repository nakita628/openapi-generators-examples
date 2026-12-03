import { initTRPC } from '@trpc/server'
import { bng2latlongRouter } from './bng2latlong'

const t = initTRPC.create()

export const appRouter = t.router({ bng2latlong: bng2latlongRouter })
