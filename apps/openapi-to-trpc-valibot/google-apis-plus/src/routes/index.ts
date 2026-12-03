import { initTRPC } from '@trpc/server'
import { activitiesRouter } from './activities'
import { commentsRouter } from './comments'
import { peopleRouter } from './people'

const t = initTRPC.create()

export const appRouter = t.router({
  activities: activitiesRouter,
  comments: commentsRouter,
  people: peopleRouter,
})
