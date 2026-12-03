import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCardProfiles = os.getCardProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardProfiles = os.postCardProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardProfilesCardProfileId = os.getCardProfilesCardProfileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
