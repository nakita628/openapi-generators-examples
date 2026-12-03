import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSigningProfilesProfileNamePermissions =
  os.getSigningProfilesProfileNamePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSigningProfilesProfileNamePermissions =
  os.postSigningProfilesProfileNamePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSigningProfilesProfileName = os.getSigningProfilesProfileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSigningProfilesProfileName = os.putSigningProfilesProfileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSigningProfilesProfileName = os.deleteSigningProfilesProfileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSigningProfiles = os.getSigningProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSigningProfilesProfileNamePermissionsStatementIdRevisionId =
  os.deleteSigningProfilesProfileNamePermissionsStatementIdRevisionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putSigningProfilesProfileNameRevoke = os.putSigningProfilesProfileNameRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
