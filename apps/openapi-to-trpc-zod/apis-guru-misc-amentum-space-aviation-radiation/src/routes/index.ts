import { initTRPC } from '@trpc/server'
import { cari7Router } from './cari7'
import { parmaRouter } from './parma'
import { routeRouter } from './route'

const t = initTRPC.create()

export const appRouter = t.router({ cari7: cari7Router, parma: parmaRouter, route: routeRouter })
