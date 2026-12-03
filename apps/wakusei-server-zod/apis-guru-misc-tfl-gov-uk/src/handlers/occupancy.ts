import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ids: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesBikePointOccupancySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyCarPark = os
  .route({
    method: 'GET',
    path: '/Occupancy/CarPark',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for all car parks that have occupancy data',
  })
  .output(z.array(TflApiPresentationEntitiesCarParkOccupancySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyCarParkId = os
  .route({
    method: 'GET',
    path: '/Occupancy/CarPark/{id}',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for a car park with a given id',
  })
  .input(z.object({ id: z.string() }))
  .output(TflApiPresentationEntitiesCarParkOccupancySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyChargeConnector = os
  .route({
    method: 'GET',
    path: '/Occupancy/ChargeConnector',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for all charge connectors',
  })
  .output(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupancyChargeConnectorIds = os
  .route({
    method: 'GET',
    path: '/Occupancy/ChargeConnector/{ids}',
    tags: ['Occupancy'],
    summary: 'Gets the occupancy for a charge connectors with a given id (sourceSystemPlaceId)',
  })
  .input(
    z.object({
      ids: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
