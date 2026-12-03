import { initTRPC } from '@trpc/server'
import { listsFormatRouter } from './lists-format'
import { listsRouter } from './lists'
import { reviewsFormatRouter } from './reviews-format'

const t = initTRPC.create()

export const appRouter = t.router({
  listsFormat: listsFormatRouter,
  lists: listsRouter,
  reviewsFormat: reviewsFormatRouter,
})
