import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      origin: type('string'),
      destination: type('string'),
      fromDate: type('string'),
      productCode: type.enumerated(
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
      ),
    }),
  )
  .output(type({}))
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
  .input(type({ aWBPrefix: type('string'), aWBNumber: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
