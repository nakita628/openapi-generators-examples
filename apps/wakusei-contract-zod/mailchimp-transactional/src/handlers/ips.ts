import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIpsList = os.postIpsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsInfo = os.postIpsInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsProvision = os.postIpsProvision.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsStartWarmup = os.postIpsStartWarmup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsCancelWarmup = os.postIpsCancelWarmup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsSetPool = os.postIpsSetPool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsDelete = os.postIpsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsListPools = os.postIpsListPools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsPoolInfo = os.postIpsPoolInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsCreatePool = os.postIpsCreatePool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsDeletePool = os.postIpsDeletePool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsCheckCustomDns = os.postIpsCheckCustomDns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpsSetCustomDns = os.postIpsSetCustomDns.handler(async ({ input }) => { throw new Error('Not implemented') })
