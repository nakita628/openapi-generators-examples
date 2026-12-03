import { initTRPC } from '@trpc/server'
import { assetRouter } from './asset'
import { catalogueRouter } from './catalogue'
import { channelRouter } from './channel'
import { contributorRouter } from './contributor'
import { featureRouter } from './feature'
import { featureTypeRouter } from './feature-type'
import { platformRouter } from './platform'
import { scheduleRouter } from './schedule'

const t = initTRPC.create()

export const appRouter = t.router({
  asset: assetRouter,
  catalogue: catalogueRouter,
  channel: channelRouter,
  contributor: contributorRouter,
  feature: featureRouter,
  featureType: featureTypeRouter,
  platform: platformRouter,
  schedule: scheduleRouter,
})
