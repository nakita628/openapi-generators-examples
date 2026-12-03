import { initTRPC } from '@trpc/server'
import { androidpublisherRouter } from './androidpublisher'

const t = initTRPC.create()

export const appRouter = t.router({ androidpublisher: androidpublisherRouter })
