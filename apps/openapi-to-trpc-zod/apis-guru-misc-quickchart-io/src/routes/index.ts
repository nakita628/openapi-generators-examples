import { initTRPC } from '@trpc/server'
import { chartRouter } from './chart'
import { qrRouter } from './qr'

const t = initTRPC.create()

export const appRouter = t.router({ chart: chartRouter, qr: qrRouter })
