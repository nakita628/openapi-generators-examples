import { initTRPC } from '@trpc/server'
import { egm2008Router } from './egm2008'

const t = initTRPC.create()

export const appRouter = t.router({ egm2008: egm2008Router })
