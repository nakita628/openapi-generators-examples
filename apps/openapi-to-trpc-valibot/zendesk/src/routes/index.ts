import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { oauthRouter } from './oauth'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, oauth: oauthRouter })
