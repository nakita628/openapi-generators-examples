import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteOwnersOwnerIdMembersUserId = os.deleteOwnersOwnerIdMembersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchOwnersOwnerIdMembersUserId = os.patchOwnersOwnerIdMembersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOwners = os.getOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOwnersOwnerId = os.getOwnersOwnerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOwnersOwnerIdMembers = os.getOwnersOwnerIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOwnersOwnerIdAuditLogs = os.getOwnersOwnerIdAuditLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
