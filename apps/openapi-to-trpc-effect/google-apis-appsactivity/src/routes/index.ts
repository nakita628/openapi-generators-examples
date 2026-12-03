import { initTRPC } from '@trpc/server'
import { activitiesRouter } from './activities'

const t = initTRPC.create()

export const appRouter = t.router({ activities: activitiesRouter })
