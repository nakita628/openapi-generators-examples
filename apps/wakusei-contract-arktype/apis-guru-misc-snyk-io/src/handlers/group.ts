import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGroupGroupIdAudit = os.postGroupGroupIdAudit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupGroupIdMembers = os.getGroupGroupIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupGroupIdOrgOrgIdMembers = os.postGroupGroupIdOrgOrgIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupGroupIdOrgs = os.getGroupGroupIdOrgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupGroupIdRoles = os.getGroupGroupIdRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupGroupIdSettings = os.getGroupGroupIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupGroupIdSettings = os.putGroupGroupIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupGroupIdTags = os.getGroupGroupIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupGroupIdTagsDelete = os.postGroupGroupIdTagsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
