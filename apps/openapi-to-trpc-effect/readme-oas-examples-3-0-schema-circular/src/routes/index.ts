import { initTRPC } from '@trpc/server'
import { nestedTestRouter } from './nested-test'
import { circularRouter } from './circular'
import { notQuiteCircularRouter } from './not-quite-circular'

const t = initTRPC.create()

export const appRouter = t.router({
  nestedTest: nestedTestRouter,
  circular: circularRouter,
  notQuiteCircular: notQuiteCircularRouter,
})
