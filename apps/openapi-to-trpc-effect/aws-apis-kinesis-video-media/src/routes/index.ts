import { initTRPC } from '@trpc/server'
import { getMediaRouter } from './get-media'

const t = initTRPC.create()

export const appRouter = t.router({ getMedia: getMediaRouter })
