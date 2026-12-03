import { initTRPC } from '@trpc/server'
import { searchRouter } from './search'
import { searchperpackageRouter } from './searchperpackage'

const t = initTRPC.create()

export const appRouter = t.router({
  search: searchRouter,
  searchperpackage: searchperpackageRouter,
})
