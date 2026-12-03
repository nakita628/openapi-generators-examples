import { initTRPC } from '@trpc/server'
import { userRouter } from './user'
import { workspacesRouter } from './workspaces'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  user: userRouter,
  workspaces: workspacesRouter,
  root: rootRouter,
})
