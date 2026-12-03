import { initTRPC } from '@trpc/server'
import { deviceRouter } from './device'
import { firmwareRouter } from './firmware'

const t = initTRPC.create()

export const appRouter = t.router({ device: deviceRouter, firmware: firmwareRouter })
