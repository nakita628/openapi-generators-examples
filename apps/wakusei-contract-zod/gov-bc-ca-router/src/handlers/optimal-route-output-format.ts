import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOptimalRouteOutputFormat = os.getOptimalRouteOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOptimalRouteOutputFormat = os.postOptimalRouteOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
