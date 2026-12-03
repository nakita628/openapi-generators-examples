import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUnassignPrivateNatGatewayAddress =
  os.getActionUnassignPrivateNatGatewayAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUnassignPrivateNatGatewayAddress =
  os.postActionUnassignPrivateNatGatewayAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
