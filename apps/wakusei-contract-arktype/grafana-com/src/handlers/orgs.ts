import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrgsOrgSlugOrIdBilledUsage = os.getOrgsOrgSlugOrIdBilledUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgsOrgSlugOrIdBilledUsageHistory = os.getOrgsOrgSlugOrIdBilledUsageHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgsOrgSlugInstances = os.getOrgsOrgSlugInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgsSlugOrId = os.getOrgsSlugOrId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgsSlugOrIdCheckVisibility = os.getOrgsSlugOrIdCheckVisibility.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgsSlugOrIdMembers = os.getOrgsSlugOrIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrgsSlugOrIdMembers = os.postOrgsSlugOrIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgsSlugOrIdMembersUsernameOrId = os.getOrgsSlugOrIdMembersUsernameOrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrgsSlugOrIdMembersUsernameOrId = os.postOrgsSlugOrIdMembersUsernameOrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrgsSlugOrIdMembersUsernameOrId =
  os.deleteOrgsSlugOrIdMembersUsernameOrId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgsSlugOrIdSettings = os.getOrgsSlugOrIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrgsSlugOrIdSettings = os.postOrgsSlugOrIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
