import { initTRPC } from '@trpc/server'
import { permissionGroupRouter } from './permission-group'
import { datasetsRouter } from './datasets'
import { datasetsv2Router } from './datasetsv2'
import { userRouter } from './user'
import { credentialsRouter } from './credentials'
import { workingLocationV1Router } from './working-location-v1'
import { permissionGroupMaxResultsRouter } from './permission-group-max-results'
import { userMaxResultsRouter } from './user-max-results'

const t = initTRPC.create()

export const appRouter = t.router({
  permissionGroup: permissionGroupRouter,
  datasets: datasetsRouter,
  datasetsv2: datasetsv2Router,
  user: userRouter,
  credentials: credentialsRouter,
  workingLocationV1: workingLocationV1Router,
  permissionGroupMaxResults: permissionGroupMaxResultsRouter,
  userMaxResults: userMaxResultsRouter,
})
