import { initTRPC } from '@trpc/server'
import { getareacodeRouter } from './getareacode'

const t = initTRPC.create()

export const appRouter = t.router({ getareacode: getareacodeRouter })
