import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn =
  os.putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn =
  os.deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityProfilesSecurityProfileName =
  os.getSecurityProfilesSecurityProfileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityProfilesSecurityProfileName =
  os.postSecurityProfilesSecurityProfileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityProfilesSecurityProfileName =
  os.deleteSecurityProfilesSecurityProfileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSecurityProfilesSecurityProfileName =
  os.patchSecurityProfilesSecurityProfileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityProfiles = os.getSecurityProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityProfilesSecurityProfileNameTargets =
  os.getSecurityProfilesSecurityProfileNameTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
