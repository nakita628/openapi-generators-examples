import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSalesReverb = os
  .route({
    method: 'GET',
    path: '/sales/reverb',
    tags: ['sales'],
    summary: 'View upcoming and live Reverb official sales.',
    description: 'View upcoming and live Reverb official sales.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSalesSeller = os
  .route({
    method: 'GET',
    path: '/sales/seller',
    tags: ['sales'],
    summary: 'View your created sales.',
    description: 'View your created sales.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSalesSaleIdListings = os
  .route({
    method: 'POST',
    path: '/sales/{sale_id}/listings',
    tags: ['sales'],
    summary: 'Add listings to a sale',
    description: 'Add listings to a sale',
    successStatus: 201,
  })
  .input(type({ sale_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSalesSaleIdListings = os
  .route({
    method: 'DELETE',
    path: '/sales/{sale_id}/listings',
    tags: ['sales'],
    summary: 'Remove a listing from a sale',
    description: 'Remove a listing from a sale',
    successStatus: 204,
  })
  .input(type({ sale_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSalesSlug = os
  .route({ method: 'GET', path: '/sales/{slug}', tags: ['sales'] })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
