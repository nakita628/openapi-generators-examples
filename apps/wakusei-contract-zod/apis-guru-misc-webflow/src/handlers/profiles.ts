import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProfilesProfileId = os.getProfilesProfileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProfilesProfileId = os.patchProfilesProfileId.handler(async ({ input }) => { throw new Error('Not implemented') })
