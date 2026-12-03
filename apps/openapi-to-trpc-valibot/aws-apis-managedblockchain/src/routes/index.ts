import { initTRPC } from '@trpc/server'
import { accessorsRouter } from './accessors'
import { networksRouter } from './networks'
import { invitationsRouter } from './invitations'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  accessors: accessorsRouter,
  networks: networksRouter,
  invitations: invitationsRouter,
  tags: tagsRouter,
})
