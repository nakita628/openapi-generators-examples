import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCsps = os
  .route({
    method: 'GET',
    path: '/csps',
    tags: ['csps'],
    summary: 'Returns a set of comparison shopping pages based on the current params',
    description: 'Returns a set of comparison shopping pages based on the current params',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCspsCategories = os
  .route({ method: 'GET', path: '/csps/categories', tags: ['csps'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCspsFind = os
  .route({
    method: 'GET',
    path: '/csps/find',
    tags: ['csps'],
    summary: 'Show comparison shopping page',
    description: 'Show comparison shopping page',
  })
  .input(type({ 'id?': type('string'), 'slug?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCspsId = os
  .route({ method: 'GET', path: '/csps/{id}', tags: ['csps'] })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
