import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  TflApiPresentationEntitiesBikePointOccupancySchema,
  TflApiPresentationEntitiesCarParkOccupancySchema,
  TflApiPresentationEntitiesChargeConnectorOccupancySchema,
} from '../components'

export const getOccupancyBikePointsIds = os
  .route({
    method: 'GET',
    path: '/Occupancy/BikePoints/{ids}',
    tags: ['Occupancy'],
    summary: 'Get the occupancy for bike points.',
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TflApiPresentationEntitiesBikePointOccupancySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyCarPark = os
  .route({
    method: 'GET',
    path: '/Occupancy/CarPark',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for all car parks that have occupancy data',
  })
  .output(type(TflApiPresentationEntitiesCarParkOccupancySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyCarParkId = os
  .route({
    method: 'GET',
    path: '/Occupancy/CarPark/{id}',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for a car park with a given id',
  })
  .input(type({ id: type('string') }))
  .output(TflApiPresentationEntitiesCarParkOccupancySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyChargeConnector = os
  .route({
    method: 'GET',
    path: '/Occupancy/ChargeConnector',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for all charge connectors',
  })
  .output(type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyChargeConnectorIds = os
  .route({
    method: 'GET',
    path: '/Occupancy/ChargeConnector/{ids}',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for a charge connectors with a given id (sourceSystemPlaceId)',
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
