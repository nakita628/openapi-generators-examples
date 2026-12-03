import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTransitGatewayPolicyTable =
  os.getActionCreateTransitGatewayPolicyTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateTransitGatewayPolicyTable =
  os.postActionCreateTransitGatewayPolicyTable.handler(async ({ input }) => { throw new Error('Not implemented') })
