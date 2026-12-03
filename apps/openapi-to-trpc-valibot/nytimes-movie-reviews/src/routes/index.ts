import { initTRPC } from '@trpc/server'
import { criticsRouter } from './critics'
import { reviewsRouter } from './reviews'

const t = initTRPC.create()

export const appRouter = t.router({ critics: criticsRouter, reviews: reviewsRouter })
