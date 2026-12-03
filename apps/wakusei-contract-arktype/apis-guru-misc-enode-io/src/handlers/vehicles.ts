import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVehicles = os.getVehicles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVehiclesVehicleId = os.getVehiclesVehicleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVehiclesVehicleIdChargeState = os.getVehiclesVehicleIdChargeState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVehiclesVehicleIdCharging = os.postVehiclesVehicleIdCharging.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVehiclesVehicleIdInformation = os.getVehiclesVehicleIdInformation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVehiclesVehicleIdLocation = os.getVehiclesVehicleIdLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVehiclesVehicleIdOdometer = os.getVehiclesVehicleIdOdometer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVehiclesVehicleIdSmartChargingPolicy =
  os.getVehiclesVehicleIdSmartChargingPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVehiclesVehicleIdSmartChargingPolicy =
  os.putVehiclesVehicleIdSmartChargingPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVehiclesVehicleIdWatch = os.postVehiclesVehicleIdWatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
