import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVerifyProfiles = os.getVerifyProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerifyProfiles = os.postVerifyProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVerifyProfilesVerifyProfileId = os.getVerifyProfilesVerifyProfileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteVerifyProfilesVerifyProfileId = os.deleteVerifyProfilesVerifyProfileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchVerifyProfilesVerifyProfileId = os.patchVerifyProfilesVerifyProfileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
