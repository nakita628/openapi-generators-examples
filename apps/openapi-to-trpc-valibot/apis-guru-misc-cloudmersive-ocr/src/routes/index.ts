import { initTRPC } from '@trpc/server'
import { ocrRouter } from './ocr'

const t = initTRPC.create()

export const appRouter = t.router({ ocr: ocrRouter })
