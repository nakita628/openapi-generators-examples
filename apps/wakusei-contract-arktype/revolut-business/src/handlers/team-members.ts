import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamMembers = os.getTeamMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamMembers = os.postTeamMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamMembersTeamMemberId = os.getTeamMembersTeamMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTeamMembersTeamMemberId = os.deleteTeamMembersTeamMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTeamMembersTeamMemberIdDepartment = os.putTeamMembersTeamMemberIdDepartment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTeamMembersTeamMemberIdDepartment =
  os.deleteTeamMembersTeamMemberIdDepartment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamMembersTeamMemberIdManager = os.putTeamMembersTeamMemberIdManager.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTeamMembersTeamMemberIdManager = os.deleteTeamMembersTeamMemberIdManager.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTeamMembersTeamMemberIdRole = os.putTeamMembersTeamMemberIdRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamMembersTeamMemberIdSuspend = os.postTeamMembersTeamMemberIdSuspend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamMembersTeamMemberIdUnsuspend = os.postTeamMembersTeamMemberIdUnsuspend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
