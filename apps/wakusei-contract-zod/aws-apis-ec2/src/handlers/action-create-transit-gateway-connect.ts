import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTransitGatewayConnect = os.getActionCreateTransitGatewayConnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateTransitGatewayConnect =
  os.postActionCreateTransitGatewayConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
