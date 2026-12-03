import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateTransitGatewayPolicyTable =
  os.getActionDisassociateTransitGatewayPolicyTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateTransitGatewayPolicyTable =
  os.postActionDisassociateTransitGatewayPolicyTable.handler(async ({ input }) => { throw new Error('Not implemented') })
