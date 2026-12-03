import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putSecurityProfilesInstanceId = os.putSecurityProfilesInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityProfilesInstanceIdSecurityProfileId =
  os.getSecurityProfilesInstanceIdSecurityProfileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityProfilesInstanceIdSecurityProfileId =
  os.postSecurityProfilesInstanceIdSecurityProfileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityProfilesInstanceIdSecurityProfileId =
  os.deleteSecurityProfilesInstanceIdSecurityProfileId.handler(async ({ input }) => { throw new Error('Not implemented') })
