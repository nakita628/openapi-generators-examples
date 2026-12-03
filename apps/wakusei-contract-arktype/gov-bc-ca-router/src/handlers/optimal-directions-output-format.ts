import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOptimalDirectionsOutputFormat = os.getOptimalDirectionsOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOptimalDirectionsOutputFormat = os.postOptimalDirectionsOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
