import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      origin: v.string(),
      destination: v.string(),
      fromDate: v.string(),
      productCode: v.picklist([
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
  .output(v.object({}))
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
  .input(v.object({ aWBPrefix: v.string(), aWBNumber: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
