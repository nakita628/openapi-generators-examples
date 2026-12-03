import { initTRPC } from '@trpc/server'
import { appidAppIdRouter } from './appid-app-id'
import { recipeRouter } from './recipe'
import { configRouter } from './config'

const t = initTRPC.create()

export const appRouter = t.router({
  appidAppId: appidAppIdRouter,
  recipe: recipeRouter,
  config: configRouter,
})
