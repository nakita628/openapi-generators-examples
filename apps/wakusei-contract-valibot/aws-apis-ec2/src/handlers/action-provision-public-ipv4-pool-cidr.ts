import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionProvisionPublicIpv4PoolCidr = os.getActionProvisionPublicIpv4PoolCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionProvisionPublicIpv4PoolCidr =
  os.postActionProvisionPublicIpv4PoolCidr.handler(async ({ input }) => { throw new Error('Not implemented') })
