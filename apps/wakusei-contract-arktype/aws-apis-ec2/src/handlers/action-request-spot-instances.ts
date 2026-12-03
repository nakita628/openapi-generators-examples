import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRequestSpotInstances = os.getActionRequestSpotInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRequestSpotInstances = os.postActionRequestSpotInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
