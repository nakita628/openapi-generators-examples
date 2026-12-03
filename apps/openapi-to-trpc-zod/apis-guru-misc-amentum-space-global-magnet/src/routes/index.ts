import { initTRPC } from '@trpc/server'
import { magneticFieldRouter } from './magnetic-field'

const t = initTRPC.create()

export const appRouter = t.router({ magneticField: magneticFieldRouter })
