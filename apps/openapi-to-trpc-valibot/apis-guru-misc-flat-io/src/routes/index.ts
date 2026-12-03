import { initTRPC } from '@trpc/server'
import { classesRouter } from './classes'
import { collectionsRouter } from './collections'
import { groupsRouter } from './groups'
import { meRouter } from './me'
import { organizationsRouter } from './organizations'
import { scoresRouter } from './scores'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  classes: classesRouter,
  collections: collectionsRouter,
  groups: groupsRouter,
  me: meRouter,
  organizations: organizationsRouter,
  scores: scoresRouter,
  users: usersRouter,
})
