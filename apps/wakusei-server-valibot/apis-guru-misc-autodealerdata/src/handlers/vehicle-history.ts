import { os } from '@orpc/server'
import * as v from 'valibot'
import { HistoryRespSchema } from '../components'

export const getVehicleHistory = os
  .route({
    method: 'GET',
    path: '/vehicleHistory',
    tags: ['Vehicle Data', 'Premium', 'Starter Plan Or Greater'],
    summary: 'Premium. Simple Vehicle History Report',
    description:
      "Premium. Provides a simple report detailing a vechicle's sales history at dealerships. Data includes the name of the dealership, dates it was for sale,\nprice, new/used condition, mileage, dealership state, and dealership zip code. Data availability goes back to early 2016. \n\nIf your use case involves checking if a vehicle has appeared on the open market on or after a given date see \nthe /vehicleSeen endpoint.",
    successDescription: 'Successful Response',
  })
  .input(v.object({ jwt: v.string(), vin: v.string() }))
  .output(HistoryRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
