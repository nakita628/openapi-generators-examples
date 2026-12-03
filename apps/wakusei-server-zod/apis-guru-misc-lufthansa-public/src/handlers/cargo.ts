import { os } from '@orpc/server'
import * as z from 'zod'

export const getCargoGetRouteOriginDestinationFromDateProductCode = os
  .route({
    method: 'GET',
    path: '/cargo/getRoute/{origin}-{destination}/{fromDate}/{productCode}',
    tags: ['Cargo'],
    summary: 'Retrieve all flights',
    description:
      'Retrieve a list of all possible flights (both direct and connecting) between two airports on a given date. Routes are available for today and up to days in the future.',
  })
  .input(
    z.object({
      origin: z.string(),
      destination: z.string(),
      fromDate: z.string(),
      productCode: z.enum([
        'FAN',
        'FCO',
        'FCP',
        'FDG',
        'FTF',
        'FUN',
        'FWN',
        'YCO',
        'YCP',
        'YDG',
        'YNB',
        'YNZ',
        'YTF',
        'YUN',
        'ZXB',
        'ZXF',
        'ZXR',
      ]),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCargoShipmentTrackingAWBPrefixAWBNumber = os
  .route({
    method: 'GET',
    path: '/cargo/shipmentTracking/{aWBPrefix}-{aWBNumber}',
    tags: ['Cargo'],
    summary: 'Shipment Tracking',
    description:
      'With this tracking service you can easily retrieve your shipment or flight status information.',
  })
  .input(z.object({ aWBPrefix: z.string(), aWBNumber: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
