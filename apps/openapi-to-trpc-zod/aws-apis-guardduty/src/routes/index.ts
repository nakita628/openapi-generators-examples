import { initTRPC } from '@trpc/server'
import { detectorRouter } from './detector'
import { invitationRouter } from './invitation'
import { adminRouter } from './admin'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  detector: detectorRouter,
  invitation: invitationRouter,
  admin: adminRouter,
  tags: tagsRouter,
})
