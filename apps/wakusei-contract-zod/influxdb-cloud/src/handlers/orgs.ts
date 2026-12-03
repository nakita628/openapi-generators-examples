import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrgs = os.getOrgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrgs = os.postOrgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgsOrgID = os.getOrgsOrgID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrgsOrgID = os.deleteOrgsOrgID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrgsOrgID = os.patchOrgsOrgID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgsOrgIDSecrets = os.getOrgsOrgIDSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrgsOrgIDSecrets = os.patchOrgsOrgIDSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgsOrgIDMembers = os.getOrgsOrgIDMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrgsOrgIDMembers = os.postOrgsOrgIDMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrgsOrgIDMembersUserID = os.deleteOrgsOrgIDMembersUserID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgsOrgIDOwners = os.getOrgsOrgIDOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrgsOrgIDOwners = os.postOrgsOrgIDOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrgsOrgIDOwnersUserID = os.deleteOrgsOrgIDOwnersUserID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrgsOrgIDSecretsDelete = os.postOrgsOrgIDSecretsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOrgsOrgIDSecretsSecretID = os.deleteOrgsOrgIDSecretsSecretID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgsOrgIDLimits = os.getOrgsOrgIDLimits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgsOrgIDUsage = os.getOrgsOrgIDUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
