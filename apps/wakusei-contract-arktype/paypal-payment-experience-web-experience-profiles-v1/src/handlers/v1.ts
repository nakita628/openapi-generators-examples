import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1PaymentExperienceWebProfiles = os.getV1PaymentExperienceWebProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PaymentExperienceWebProfiles = os.postV1PaymentExperienceWebProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PaymentExperienceWebProfilesId = os.getV1PaymentExperienceWebProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1PaymentExperienceWebProfilesId = os.putV1PaymentExperienceWebProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1PaymentExperienceWebProfilesId =
  os.deleteV1PaymentExperienceWebProfilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1PaymentExperienceWebProfilesId =
  os.patchV1PaymentExperienceWebProfilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
