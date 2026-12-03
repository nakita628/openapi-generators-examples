import { initTRPC } from '@trpc/server'
import { billsRouter } from './bills'
import { committeesRouter } from './committees'
import { eventsRouter } from './events'
import { jurisdictionsRouter } from './jurisdictions'
import { metricsRouter } from './metrics'
import { peopleRouter } from './people'
import { peopleGeoRouter } from './people-geo'

const t = initTRPC.create()

export const appRouter = t.router({
  bills: billsRouter,
  committees: committeesRouter,
  events: eventsRouter,
  jurisdictions: jurisdictionsRouter,
  metrics: metricsRouter,
  people: peopleRouter,
  peopleGeo: peopleGeoRouter,
})
