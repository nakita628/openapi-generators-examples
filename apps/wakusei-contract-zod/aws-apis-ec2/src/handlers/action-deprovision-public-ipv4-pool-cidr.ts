import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeprovisionPublicIpv4PoolCidr =
  os.getActionDeprovisionPublicIpv4PoolCidr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeprovisionPublicIpv4PoolCidr =
  os.postActionDeprovisionPublicIpv4PoolCidr.handler(async ({ input }) => { throw new Error('Not implemented') })
