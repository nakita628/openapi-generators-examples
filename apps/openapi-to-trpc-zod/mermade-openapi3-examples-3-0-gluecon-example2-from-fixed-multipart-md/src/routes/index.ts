import { initTRPC } from '@trpc/server'
import { submitRouter } from './submit'

const t = initTRPC.create()

export const appRouter = t.router({ submit: submitRouter })
