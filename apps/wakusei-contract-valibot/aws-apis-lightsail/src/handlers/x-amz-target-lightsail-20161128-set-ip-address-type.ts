import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLightsail20161128SetIpAddressType =
  os.postXAmzTargetLightsail20161128SetIpAddressType.handler(async ({ input }) => { throw new Error('Not implemented') })
