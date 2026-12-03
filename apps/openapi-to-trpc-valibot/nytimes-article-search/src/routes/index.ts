import { initTRPC } from '@trpc/server'
import { articlesearchJsonRouter } from './articlesearch-json'

const t = initTRPC.create()

export const appRouter = t.router({ articlesearchJson: articlesearchJsonRouter })
