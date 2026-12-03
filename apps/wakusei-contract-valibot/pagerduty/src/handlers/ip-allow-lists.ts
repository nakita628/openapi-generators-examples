import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIpAllowLists = os.getIpAllowLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpAllowLists = os.postIpAllowLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpAllowListsId = os.getIpAllowListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIpAllowListsId = os.putIpAllowListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIpAllowListsId = os.deleteIpAllowListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpAllowListsIdAuditRecords = os.getIpAllowListsIdAuditRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
