import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateRouteTable = os.getActionDisassociateRouteTable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisassociateRouteTable = os.postActionDisassociateRouteTable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
