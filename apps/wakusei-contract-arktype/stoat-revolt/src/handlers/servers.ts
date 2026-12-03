import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postServersCreate = os.postServersCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServersTarget = os.getServersTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServersTarget = os.deleteServersTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchServersTarget = os.patchServersTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServersTargetAck = os.putServersTargetAck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServersServerChannels = os.postServersServerChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServersTargetMembers = os.getServersTargetMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServersServerIdMembersMemberId = os.getServersServerIdMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteServersServerIdMembersMemberId = os.deleteServersServerIdMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchServersServerIdMembersMemberId = os.patchServersServerIdMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServersTargetMembersExperimentalQuery =
  os.getServersTargetMembersExperimentalQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServersServerBansTarget = os.putServersServerBansTarget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteServersServerBansTarget = os.deleteServersServerBansTarget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServersTargetBans = os.getServersTargetBans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServersTargetInvites = os.getServersTargetInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServersTargetRoles = os.postServersTargetRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServersTargetRolesRoleId = os.getServersTargetRolesRoleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteServersTargetRolesRoleId = os.deleteServersTargetRolesRoleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchServersTargetRolesRoleId = os.patchServersTargetRolesRoleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServersTargetPermissionsRoleId = os.putServersTargetPermissionsRoleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServersTargetPermissionsDefault = os.putServersTargetPermissionsDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServersTargetEmojis = os.getServersTargetEmojis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchServersTargetRolesRanks = os.patchServersTargetRolesRanks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServersTargetAuditLogs = os.getServersTargetAuditLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServersServerDiscover = os.getServersServerDiscover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServersServerDiscover = os.putServersServerDiscover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServersServerDiscover = os.deleteServersServerDiscover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
