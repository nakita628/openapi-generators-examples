import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaskEventTracks = os.getTaskEventTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskEventTracksId = os.getTaskEventTracksId.handler(async ({ input }) => { throw new Error('Not implemented') })
