import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { websocketRouter } from './websocket'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, websocket: websocketRouter })
