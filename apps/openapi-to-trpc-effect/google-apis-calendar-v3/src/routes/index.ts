import { initTRPC } from '@trpc/server'
import { calendarsRouter } from './calendars'
import { channelsRouter } from './channels'
import { colorsRouter } from './colors'
import { freeBusyRouter } from './free-busy'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  calendars: calendarsRouter,
  channels: channelsRouter,
  colors: colorsRouter,
  freeBusy: freeBusyRouter,
  users: usersRouter,
})
