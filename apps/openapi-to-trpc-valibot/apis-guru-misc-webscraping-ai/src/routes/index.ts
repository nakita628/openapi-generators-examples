import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { htmlRouter } from './html'
import { selectedRouter } from './selected'
import { selectedMultipleRouter } from './selected-multiple'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  html: htmlRouter,
  selected: selectedRouter,
  selectedMultiple: selectedMultipleRouter,
})
