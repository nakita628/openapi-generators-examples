import { initTRPC } from '@trpc/server'
import { svgconvertRouter } from './svgconvert'

const t = initTRPC.create()

export const appRouter = t.router({ svgconvert: svgconvertRouter })
