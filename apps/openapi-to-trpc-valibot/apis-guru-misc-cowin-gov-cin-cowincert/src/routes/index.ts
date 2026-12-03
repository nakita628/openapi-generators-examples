import { initTRPC } from '@trpc/server'
import { pdfRouter } from './pdf'

const t = initTRPC.create()

export const appRouter = t.router({ pdf: pdfRouter })
