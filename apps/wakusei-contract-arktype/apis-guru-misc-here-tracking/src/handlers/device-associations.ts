import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeviceAssociationsV2Health = os.getDeviceAssociationsV2Health.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDeviceAssociationsV2Version = os.getDeviceAssociationsV2Version.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDeviceAssociationsV2TrackingIdGeofences =
  os.getDeviceAssociationsV2TrackingIdGeofences.handler(async ({ input }) => { throw new Error('Not implemented') })
