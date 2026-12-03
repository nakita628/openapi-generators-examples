import { initTRPC } from '@trpc/server'
import { postReviewRouter } from './post-review'

const t = initTRPC.create()

export const appRouter = t.router({ postReview: postReviewRouter })
