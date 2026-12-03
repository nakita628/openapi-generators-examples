import { initTRPC } from '@trpc/server'
import { getareacodefromnumberRouter } from './getareacodefromnumber'

const t = initTRPC.create()

export const appRouter = t.router({ getareacodefromnumber: getareacodefromnumberRouter })
