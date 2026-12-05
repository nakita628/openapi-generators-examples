import { initTRPC } from '@trpc/server'
import { idsRouter } from './ids'
import { adminRouter } from './admin'
import { systemRouter } from './system'
import { searchRouter } from './search'
import { groupsRouter } from './groups'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  ids: idsRouter,
  admin: adminRouter,
  system: systemRouter,
  search: searchRouter,
  groups: groupsRouter,
  users: usersRouter,
})
