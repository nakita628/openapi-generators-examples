import { initTRPC } from '@trpc/server'
import { vVersionRouter } from './v-version'

const t = initTRPC.create()

export const appRouter = t.router({ vVersion: vVersionRouter })
