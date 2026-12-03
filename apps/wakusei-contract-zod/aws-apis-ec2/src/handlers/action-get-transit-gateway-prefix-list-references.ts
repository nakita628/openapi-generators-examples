import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetTransitGatewayPrefixListReferences =
  os.getActionGetTransitGatewayPrefixListReferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetTransitGatewayPrefixListReferences =
  os.postActionGetTransitGatewayPrefixListReferences.handler(async ({ input }) => { throw new Error('Not implemented') })
