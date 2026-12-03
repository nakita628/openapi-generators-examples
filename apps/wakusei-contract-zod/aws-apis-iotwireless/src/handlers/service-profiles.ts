import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceProfiles = os.getServiceProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServiceProfiles = os.postServiceProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceProfilesId = os.getServiceProfilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServiceProfilesId = os.deleteServiceProfilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
