import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGeofenceAssociationsV2Health = os.getGeofenceAssociationsV2Health.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGeofenceAssociationsV2Version = os.getGeofenceAssociationsV2Version.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGeofenceAssociationsV2GeofenceIdDevices =
  os.getGeofenceAssociationsV2GeofenceIdDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGeofenceAssociationsV2GeofenceIdTrackingId =
  os.putGeofenceAssociationsV2GeofenceIdTrackingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGeofenceAssociationsV2GeofenceIdTrackingId =
  os.deleteGeofenceAssociationsV2GeofenceIdTrackingId.handler(async ({ input }) => { throw new Error('Not implemented') })
