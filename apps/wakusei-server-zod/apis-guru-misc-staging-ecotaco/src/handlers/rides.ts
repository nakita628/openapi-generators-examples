import { os } from '@orpc/server'
import * as z from 'zod'

export const getRidesId = os
  .route({ method: 'GET', path: '/rides/{id}', tags: ['Rides'], summary: 'Get a ride' })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRidesIdCancel = os
  .route({
    method: 'GET',
    path: '/rides/{id}/cancel',
    tags: ['Rides'],
    summary: 'Cancel a Ride',
    description: '**Must be authenticate**',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRidesIdCancelFees = os
  .route({
    method: 'GET',
    path: '/rides/{id}/cancel_fees',
    tags: ['Rides'],
    summary: 'Cancel fee of a Ride',
    description: '**Must be authenticate**',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRidesIdEstimate = os
  .route({
    method: 'GET',
    path: '/rides/{id}/estimate',
    tags: ['Rides'],
    summary: 'Estimate a ride',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRidesIdReserve = os
  .route({
    method: 'POST',
    path: '/rides/{id}/reserve',
    tags: ['Rides'],
    summary: 'Reserve a ride',
    description:
      'To book, the ride must belong to the connected user. The ride must have a main passenger at least, the booking user id and the payment hash must be set.\n\n**Must be authenticate**',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
