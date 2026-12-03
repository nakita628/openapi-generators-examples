import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProfile = os.getProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProfile = os.postProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProfile = os.patchProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProfileEmail = os.patchProfileEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProfileIdFile = os.getProfileIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProfileMobile = os.patchProfileMobile.handler(async ({ input }) => { throw new Error('Not implemented') })
