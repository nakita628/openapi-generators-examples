import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGeofences = os.getGeofences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGeofences = os.postGeofences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGeofencesId = os.putGeofencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGeofencesId = os.deleteGeofencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
