import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrackers = os.getTrackers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTrackers = os.postTrackers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrackersId = os.getTrackersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTrackersId = os.putTrackersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTrackersId = os.patchTrackersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrackersIdPublic = os.getTrackersIdPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
