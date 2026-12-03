import { initTRPC } from '@trpc/server'
import { contentJsonRouter } from './content-json'

const t = initTRPC.create()

export const appRouter = t.router({ contentJson: contentJsonRouter })
