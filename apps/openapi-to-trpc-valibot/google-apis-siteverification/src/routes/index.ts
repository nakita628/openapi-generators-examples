import { initTRPC } from '@trpc/server'
import { tokenRouter } from './token'
import { webResourceRouter } from './web-resource'

const t = initTRPC.create()

export const appRouter = t.router({ token: tokenRouter, webResource: webResourceRouter })
