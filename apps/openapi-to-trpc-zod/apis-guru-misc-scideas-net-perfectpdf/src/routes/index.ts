import { initTRPC } from '@trpc/server'
import { perfectpdfRouter } from './perfectpdf'

const t = initTRPC.create()

export const appRouter = t.router({ perfectpdf: perfectpdfRouter })
