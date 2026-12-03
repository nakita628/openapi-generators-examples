import { initTRPC } from '@trpc/server'
import { contentRouter } from './content'
import { documentRouter } from './document'
import { searchRouter } from './search'

const t = initTRPC.create()

export const appRouter = t.router({
  content: contentRouter,
  document: documentRouter,
  search: searchRouter,
})
