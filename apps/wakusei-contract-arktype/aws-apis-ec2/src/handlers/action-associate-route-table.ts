import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateRouteTable = os.getActionAssociateRouteTable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAssociateRouteTable = os.postActionAssociateRouteTable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
