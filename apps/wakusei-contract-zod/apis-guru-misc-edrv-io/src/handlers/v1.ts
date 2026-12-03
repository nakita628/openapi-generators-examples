import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Chargestations = os.getV1Chargestations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Chargestations = os.postV1Chargestations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ChargestationsId = os.getV1ChargestationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ChargestationsId = os.deleteV1ChargestationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ChargestationsId = os.patchV1ChargestationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ChargestationsIdConnectors = os.getV1ChargestationsIdConnectors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Commands = os.getV1Commands.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsCancelreservation = os.postV1CommandsCancelreservation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CommandsChargingschedule = os.postV1CommandsChargingschedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1CommandsChargingschedule = os.deleteV1CommandsChargingschedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CommandsRemotestart = os.postV1CommandsRemotestart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CommandsRemotestop = os.postV1CommandsRemotestop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsReserve = os.postV1CommandsReserve.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsReset = os.postV1CommandsReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsUnlockconnector = os.postV1CommandsUnlockconnector.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CommandsIdVariables = os.getV1CommandsIdVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1CommandsIdVariables = os.patchV1CommandsIdVariables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Configurations = os.getV1Configurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Configurations = os.postV1Configurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfigurationsId = os.getV1ConfigurationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Connectors = os.getV1Connectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Connectors = os.postV1Connectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConnectorsId = os.getV1ConnectorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConnectorsId = os.deleteV1ConnectorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConnectorsId = os.patchV1ConnectorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Drivers = os.getV1Drivers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Drivers = os.postV1Drivers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DriversId = os.getV1DriversId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DriversId = os.deleteV1DriversId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DriversId = os.patchV1DriversId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LocationId = os.getV1LocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1LocationId = os.deleteV1LocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1LocationId = os.patchV1LocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Locations = os.getV1Locations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Locations = os.postV1Locations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Organizations = os.getV1Organizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsId = os.getV1OrganizationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsId = os.patchV1OrganizationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Realtime = os.getV1Realtime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Reservations = os.getV1Reservations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReservationsId = os.getV1ReservationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ReservationsId = os.patchV1ReservationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Tokens = os.getV1Tokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Tokens = os.postV1Tokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TokensId = os.getV1TokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TokensId = os.deleteV1TokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1TokensId = os.patchV1TokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Transactions = os.getV1Transactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TransactionsId = os.getV1TransactionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TransactionsIdCost = os.getV1TransactionsIdCost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Vehicles = os.getV1Vehicles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VehiclesId = os.getV1VehiclesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VehiclesIdBattery = os.getV1VehiclesIdBattery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VehiclesIdCharge = os.getV1VehiclesIdCharge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VehiclesIdCharge = os.postV1VehiclesIdCharge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VehiclesIdLocation = os.getV1VehiclesIdLocation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1VehiclesIdOdometer = os.getV1VehiclesIdOdometer.handler(async ({ input }) => { throw new Error('Not implemented') })
