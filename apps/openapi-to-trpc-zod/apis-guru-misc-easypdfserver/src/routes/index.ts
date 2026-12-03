import { initTRPC } from '@trpc/server'
import { makePdfRouter } from './make-pdf'

const t = initTRPC.create()

export const appRouter = t.router({ makePdf: makePdfRouter })
