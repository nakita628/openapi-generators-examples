import { initTRPC } from '@trpc/server'
import { streamsRouter } from './streams'

const t = initTRPC.create()

export const appRouter = t.router({ streams: streamsRouter })
