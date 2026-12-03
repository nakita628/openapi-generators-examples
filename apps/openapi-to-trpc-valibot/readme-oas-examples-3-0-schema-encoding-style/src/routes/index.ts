import { initTRPC } from '@trpc/server'
import { formRouter } from './form'

const t = initTRPC.create()

export const appRouter = t.router({ form: formRouter })
