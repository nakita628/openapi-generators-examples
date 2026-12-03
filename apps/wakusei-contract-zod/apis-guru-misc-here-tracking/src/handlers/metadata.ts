import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMetadataV2DevicesBatch = os.postMetadataV2DevicesBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetadataV2DevicesTrackingId = os.getMetadataV2DevicesTrackingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMetadataV2DevicesTrackingId = os.putMetadataV2DevicesTrackingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMetadataV2DevicesTrackingId = os.deleteMetadataV2DevicesTrackingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMetadataV2GeofencesBatch = os.postMetadataV2GeofencesBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetadataV2GeofencesGeofenceId = os.getMetadataV2GeofencesGeofenceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMetadataV2GeofencesGeofenceId = os.putMetadataV2GeofencesGeofenceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMetadataV2GeofencesGeofenceId = os.deleteMetadataV2GeofencesGeofenceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetadataV2Health = os.getMetadataV2Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetadataV2SensorRulesBatch = os.postMetadataV2SensorRulesBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetadataV2SensorRulesSensorRuleId = os.getMetadataV2SensorRulesSensorRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMetadataV2SensorRulesSensorRuleId = os.putMetadataV2SensorRulesSensorRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMetadataV2SensorRulesSensorRuleId =
  os.deleteMetadataV2SensorRulesSensorRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetadataV2Version = os.getMetadataV2Version.handler(async ({ input }) => { throw new Error('Not implemented') })
