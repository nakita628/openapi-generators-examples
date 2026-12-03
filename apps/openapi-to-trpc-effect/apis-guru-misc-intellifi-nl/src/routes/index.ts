import { initTRPC } from '@trpc/server'
import { authinfoRouter } from './authinfo'
import { blobsRouter } from './blobs'
import { eventsRouter } from './events'
import { itemsRouter } from './items'
import { keysRouter } from './keys'
import { kvpairsRouter } from './kvpairs'
import { locationrulesRouter } from './locationrules'
import { locationsRouter } from './locations'
import { presencesRouter } from './presences'
import { servicesRouter } from './services'
import { setsRouter } from './sets'
import { spotsRouter } from './spots'
import { spotsetsRouter } from './spotsets'
import { subscriptionsRouter } from './subscriptions'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  authinfo: authinfoRouter,
  blobs: blobsRouter,
  events: eventsRouter,
  items: itemsRouter,
  keys: keysRouter,
  kvpairs: kvpairsRouter,
  locationrules: locationrulesRouter,
  locations: locationsRouter,
  presences: presencesRouter,
  services: servicesRouter,
  sets: setsRouter,
  spots: spotsRouter,
  spotsets: spotsetsRouter,
  subscriptions: subscriptionsRouter,
  users: usersRouter,
})
