import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRouteOptimizations = os.getRouteOptimizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRouteOptimizations = os.postRouteOptimizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRouteOptimizationsId = os.getRouteOptimizationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRouteOptimizationsIdCommit = os.postRouteOptimizationsIdCommit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRouteOptimizationsIdResults = os.getRouteOptimizationsIdResults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRouteOptimizationsIdRoutes = os.getRouteOptimizationsIdRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRouteOptimizationsIdRoutes = os.postRouteOptimizationsIdRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRouteOptimizationsIdSchedule = os.postRouteOptimizationsIdSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
