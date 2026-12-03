import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessagingProfiles = os.getMessagingProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagingProfiles = os.postMessagingProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagingProfilesId = os.getMessagingProfilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMessagingProfilesId = os.deleteMessagingProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMessagingProfilesId = os.patchMessagingProfilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagingProfilesIdMetrics = os.getMessagingProfilesIdMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingProfilesIdPhoneNumbers = os.getMessagingProfilesIdPhoneNumbers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingProfilesIdShortCodes = os.getMessagingProfilesIdShortCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
