import { initTRPC } from '@trpc/server'
import { globalpageloadRouter } from './globalpageload'

const t = initTRPC.create()

export const appRouter = t.router({ globalpageload: globalpageloadRouter })
