import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { devicesRouter } from './devices'
import { locationsRouter } from './locations'
import { osBrowsersRouter } from './os-browsers'
import { profilesRouter } from './profiles'
import { resolutionsRouter } from './resolutions'
import { stopRouter } from './stop'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  devices: devicesRouter,
  locations: locationsRouter,
  osBrowsers: osBrowsersRouter,
  profiles: profilesRouter,
  resolutions: resolutionsRouter,
  stop: stopRouter,
})
