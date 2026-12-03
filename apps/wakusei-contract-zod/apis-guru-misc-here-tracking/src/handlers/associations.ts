import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putAssociationsV3DevicesBatchUpdate = os.putAssociationsV3DevicesBatchUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAssociationsV3DevicesTrackingIdBatchCreate =
  os.postAssociationsV3DevicesTrackingIdBatchCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssociationsV3DevicesTrackingIdBatchDelete =
  os.postAssociationsV3DevicesTrackingIdBatchDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssociationsV3GeofencesGeofenceId = os.getAssociationsV3GeofencesGeofenceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssociationsV3Health = os.getAssociationsV3Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssociationsV3RulesRuleId = os.getAssociationsV3RulesRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssociationsV3SensorsSensorRuleId = os.getAssociationsV3SensorsSensorRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssociationsV3Version = os.getAssociationsV3Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssociationsV3TrackingIdGeofences = os.getAssociationsV3TrackingIdGeofences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAssociationsV3TrackingIdGeofencesGeofenceId =
  os.putAssociationsV3TrackingIdGeofencesGeofenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssociationsV3TrackingIdGeofencesGeofenceId =
  os.deleteAssociationsV3TrackingIdGeofencesGeofenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssociationsV3TrackingIdRules = os.getAssociationsV3TrackingIdRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAssociationsV3TrackingIdRulesRuleId =
  os.putAssociationsV3TrackingIdRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssociationsV3TrackingIdRulesRuleId =
  os.deleteAssociationsV3TrackingIdRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssociationsV3TrackingIdSensors = os.getAssociationsV3TrackingIdSensors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAssociationsV3TrackingIdSensorsSensorRuleId =
  os.putAssociationsV3TrackingIdSensorsSensorRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssociationsV3TrackingIdSensorsSensorRuleId =
  os.deleteAssociationsV3TrackingIdSensorsSensorRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
