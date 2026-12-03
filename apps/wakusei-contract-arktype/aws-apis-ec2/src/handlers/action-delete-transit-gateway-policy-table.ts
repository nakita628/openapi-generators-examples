import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTransitGatewayPolicyTable =
  os.getActionDeleteTransitGatewayPolicyTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteTransitGatewayPolicyTable =
  os.postActionDeleteTransitGatewayPolicyTable.handler(async ({ input }) => { throw new Error('Not implemented') })
