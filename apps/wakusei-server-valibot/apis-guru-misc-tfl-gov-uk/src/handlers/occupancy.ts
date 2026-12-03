import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(v.array(TflApiPresentationEntitiesBikePointOccupancySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyCarPark = os
  .route({
    method: 'GET',
    path: '/Occupancy/CarPark',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for all car parks that have occupancy data',
  })
  .output(v.array(TflApiPresentationEntitiesCarParkOccupancySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyCarParkId = os
  .route({
    method: 'GET',
    path: '/Occupancy/CarPark/{id}',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for a car park with a given id',
  })
  .input(v.object({ id: v.string() }))
  .output(TflApiPresentationEntitiesCarParkOccupancySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyChargeConnector = os
  .route({
    method: 'GET',
    path: '/Occupancy/ChargeConnector',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for all charge connectors',
  })
  .output(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyChargeConnectorIds = os
  .route({
    method: 'GET',
    path: '/Occupancy/ChargeConnector/{ids}',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for a charge connectors with a given id (sourceSystemPlaceId)',
  })
  .input(
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
