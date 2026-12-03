import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateRouteTable = os.getActionCreateRouteTable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateRouteTable = os.postActionCreateRouteTable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
