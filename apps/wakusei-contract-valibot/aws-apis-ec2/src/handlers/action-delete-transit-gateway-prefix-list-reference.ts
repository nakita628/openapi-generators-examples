import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTransitGatewayPrefixListReference =
  os.getActionDeleteTransitGatewayPrefixListReference.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteTransitGatewayPrefixListReference =
  os.postActionDeleteTransitGatewayPrefixListReference.handler(async ({ input }) => { throw new Error('Not implemented') })
