import { initTRPC } from '@trpc/server'
import { epfscRouter } from './epfsc'
import { pecerRouter } from './pecer'
import { uncrdRouter } from './uncrd'

const t = initTRPC.create()

export const appRouter = t.router({ epfsc: epfscRouter, pecer: pecerRouter, uncrd: uncrdRouter })
