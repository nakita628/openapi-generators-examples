import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { KoboRouter } from './kobo'
import { OidcRouter } from './oidc'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, Kobo: KoboRouter, Oidc: OidcRouter })
