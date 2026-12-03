import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDedicatedIps = os.getDedicatedIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDedicatedIps = os.postDedicatedIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDedicatedIpsDedicatedIpId = os.getDedicatedIpsDedicatedIpId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDedicatedIpsDedicatedIpId = os.deleteDedicatedIpsDedicatedIpId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDedicatedIpsDedicatedIpId = os.patchDedicatedIpsDedicatedIpId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
