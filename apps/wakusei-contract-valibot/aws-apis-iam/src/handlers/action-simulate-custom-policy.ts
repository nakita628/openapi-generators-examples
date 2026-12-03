import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSimulateCustomPolicy = os.getActionSimulateCustomPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSimulateCustomPolicy = os.postActionSimulateCustomPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
