import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTransitGatewayPrefixListReference =
  os.getActionCreateTransitGatewayPrefixListReference.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateTransitGatewayPrefixListReference =
  os.postActionCreateTransitGatewayPrefixListReference.handler(async ({ input }) => { throw new Error('Not implemented') })
