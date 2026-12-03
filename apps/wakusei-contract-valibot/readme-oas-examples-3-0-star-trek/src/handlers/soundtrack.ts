import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSoundtrack = os.getSoundtrack.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSoundtrackSearch = os.getSoundtrackSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSoundtrackSearch = os.postSoundtrackSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
