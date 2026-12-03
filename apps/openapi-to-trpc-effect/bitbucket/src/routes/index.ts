import { initTRPC } from '@trpc/server'
import { addonRouter } from './addon'
import { hookEventsRouter } from './hook-events'
import { repositoriesRouter } from './repositories'
import { snippetsRouter } from './snippets'
import { teamsRouter } from './teams'
import { userRouter } from './user'
import { usersRouter } from './users'
import { workspacesRouter } from './workspaces'

const t = initTRPC.create()

export const appRouter = t.router({
  addon: addonRouter,
  hookEvents: hookEventsRouter,
  repositories: repositoriesRouter,
  snippets: snippetsRouter,
  teams: teamsRouter,
  user: userRouter,
  users: usersRouter,
  workspaces: workspacesRouter,
})
