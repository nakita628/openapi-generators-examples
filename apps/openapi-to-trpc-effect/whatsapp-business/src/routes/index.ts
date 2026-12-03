import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { whatsappRouter } from './whatsapp'

const t = initTRPC.create()

export const appRouter = t.router({ root: rootRouter, whatsapp: whatsappRouter })
