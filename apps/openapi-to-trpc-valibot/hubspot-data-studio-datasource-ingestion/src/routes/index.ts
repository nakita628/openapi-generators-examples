import { initTRPC } from '@trpc/server'
import { dataStudioRouter } from './data-studio'

const t = initTRPC.create()

export const appRouter = t.router({ dataStudio: dataStudioRouter })
