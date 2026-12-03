import { initTRPC } from '@trpc/server'
import { oauthRouter } from './oauth'

const t = initTRPC.create()

export const appRouter = t.router({ oauth: oauthRouter })
