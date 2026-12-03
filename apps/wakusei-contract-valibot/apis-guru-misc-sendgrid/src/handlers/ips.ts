import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIps = os.getIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIps = os.postIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpsAssigned = os.getIpsAssigned.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpsPools = os.getIpsPools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsPools = os.postIpsPools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpsPoolsPoolName = os.getIpsPoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIpsPoolsPoolName = os.putIpsPoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIpsPoolsPoolName = os.deleteIpsPoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsPoolsPoolNameIps = os.postIpsPoolsPoolNameIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIpsPoolsPoolNameIpsIp = os.deleteIpsPoolsPoolNameIpsIp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIpsRemaining = os.getIpsRemaining.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpsWarmup = os.getIpsWarmup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsWarmup = os.postIpsWarmup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpsWarmupIpAddress = os.getIpsWarmupIpAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIpsWarmupIpAddress = os.deleteIpsWarmupIpAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpsIpAddress = os.getIpsIpAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
