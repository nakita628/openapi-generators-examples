import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const patchV2Name = os.patchV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentProfiles = os.postV2ParentProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentProfilesCreateOffline = os.postV2ParentProfilesCreateOffline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
