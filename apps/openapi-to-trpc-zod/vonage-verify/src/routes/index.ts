import { initTRPC } from '@trpc/server'
import { checkRouter } from './check'
import { controlRouter } from './control'
import { networkUnblockRouter } from './network-unblock'
import { psd2Router } from './psd2'
import { searchRouter } from './search'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  check: checkRouter,
  control: controlRouter,
  networkUnblock: networkUnblockRouter,
  psd2: psd2Router,
  search: searchRouter,
  root: rootRouter,
})
