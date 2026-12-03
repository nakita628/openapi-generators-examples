import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGeofencesV2 = os.getGeofencesV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGeofencesV2 = os.postGeofencesV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGeofencesV2 = os.deleteGeofencesV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGeofencesV2Health = os.getGeofencesV2Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGeofencesV2TrainingTest = os.postGeofencesV2TrainingTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGeofencesV2Version = os.getGeofencesV2Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGeofencesV2GeofenceId = os.getGeofencesV2GeofenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGeofencesV2GeofenceId = os.putGeofencesV2GeofenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGeofencesV2GeofenceId = os.deleteGeofencesV2GeofenceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGeofencesV2GeofenceIdPoiTraining = os.postGeofencesV2GeofenceIdPoiTraining.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
