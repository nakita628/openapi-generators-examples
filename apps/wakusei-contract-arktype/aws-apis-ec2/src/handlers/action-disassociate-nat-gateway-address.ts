import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateNatGatewayAddress =
  os.getActionDisassociateNatGatewayAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateNatGatewayAddress =
  os.postActionDisassociateNatGatewayAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
