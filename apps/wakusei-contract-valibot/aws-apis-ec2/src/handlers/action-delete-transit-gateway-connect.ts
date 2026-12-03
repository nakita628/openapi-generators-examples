import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTransitGatewayConnect = os.getActionDeleteTransitGatewayConnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteTransitGatewayConnect =
  os.postActionDeleteTransitGatewayConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
