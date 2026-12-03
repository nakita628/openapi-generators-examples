import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMe = os.getMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMe = os.putMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMePersonal = os.putMePersonal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMePreferences = os.putMePreferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePreferencesOptions = os.getMePreferencesOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeProfile = os.putMeProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeSkinny = os.getMeSkinny.handler(async ({ input }) => { throw new Error('Not implemented') })
