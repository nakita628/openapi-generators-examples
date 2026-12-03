import { initTRPC } from '@trpc/server'
import { packagingGroupsRouter } from './packaging-groups'
import { assetsRouter } from './assets'
import { packagingConfigurationsRouter } from './packaging-configurations'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  packagingGroups: packagingGroupsRouter,
  assets: assetsRouter,
  packagingConfigurations: packagingConfigurationsRouter,
  tags: tagsRouter,
})
