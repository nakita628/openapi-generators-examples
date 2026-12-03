import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanRespSchema } from '../components'

export const getVehicleSeen = os
  .route({
    method: 'GET',
    path: '/vehicleSeen',
    tags: ['Vehicle Data', 'Application Acceleration', 'Analyst Plan Or Greater'],
    summary: 'Checks if a VIN appeared on the market on or after a given date.',
    description:
      'Checks our database to see if we have data on a VIN that appeared on the open market on or after the given date with a True/False response. \nThis endpoint is more cost effective than the /vehicleHistory endpoint if your use case\nrequires searching a large list of vehicles with a low individual likelyhood of appearing on the open market. (For example searching for a specific stolen vehicle).',
    successDescription: 'Successful Response',
  })
  .input(z.object({ jwt: z.string(), vin: z.string(), afterDate: z.iso.date() }))
  .output(BooleanRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
