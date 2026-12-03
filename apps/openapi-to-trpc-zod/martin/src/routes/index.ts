import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { cacheRouter } from './cache'
import { catalogRouter } from './catalog'
import { fontRouter } from './font'
import { healthRouter } from './health'
import { ogcRouter } from './ogc'
import { sdfSpriteRouter } from './sdf-sprite'
import { spriteRouter } from './sprite'
import { styleRouter } from './style'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  cache: cacheRouter,
  catalog: catalogRouter,
  font: fontRouter,
  health: healthRouter,
  ogc: ogcRouter,
  sdfSprite: sdfSpriteRouter,
  sprite: spriteRouter,
  style: styleRouter,
})
