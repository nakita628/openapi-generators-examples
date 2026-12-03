import { initTRPC } from '@trpc/server'
import { foodRouter } from './food'
import { mealplannerRouter } from './mealplanner'
import { recipesRouter } from './recipes'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  food: foodRouter,
  mealplanner: mealplannerRouter,
  recipes: recipesRouter,
  users: usersRouter,
})
