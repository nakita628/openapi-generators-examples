import { os } from '@orpc/server'
import {
  CapacityCheckPerFacilityListSchema,
  CapacityCheckPerMetroListSchema,
  CapacityInputSchema,
  CapacityListSchema,
} from '../components'

export const getCapacity = os
  .route({
    method: 'GET',
    path: '/capacity',
    tags: ['Capacity'],
    summary: 'View capacity',
    description: 'Returns a list of facilities and plans with their current capacity.',
    successDescription: 'ok',
  })
  .output(CapacityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCapacity = os
  .route({
    method: 'POST',
    path: '/capacity',
    tags: ['Capacity'],
    summary: 'Check capacity',
    description: 'Validates if a deploy can be fulfilled.',
    deprecated: true,
    successDescription: 'ok',
  })
  .input(CapacityInputSchema)
  .output(CapacityCheckPerFacilityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCapacityMetros = os
  .route({
    method: 'GET',
    path: '/capacity/metros',
    tags: ['Capacity'],
    summary: 'View capacity for metros',
    description: 'Returns a list of metros and plans with their current capacity.',
    successDescription: 'ok',
  })
  .output(CapacityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCapacityMetros = os
  .route({
    method: 'POST',
    path: '/capacity/metros',
    tags: ['Capacity'],
    summary: 'Check capacity for a metro',
    description: 'Validates if a deploy can be fulfilled in a metro.',
    successDescription: 'ok',
  })
  .input(CapacityInputSchema)
  .output(CapacityCheckPerMetroListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
