import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeviceProfiles = os.getDeviceProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeviceProfiles = os.postDeviceProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeviceProfilesId = os.getDeviceProfilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDeviceProfilesId = os.deleteDeviceProfilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
