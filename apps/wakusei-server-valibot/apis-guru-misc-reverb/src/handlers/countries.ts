import { os } from '@orpc/server'

export const getCountries = os
  .route({
    method: 'GET',
    path: '/countries',
    tags: ['countries'],
    summary: 'Retrieve a list of country codes with corresponding subregions',
    description: 'Retrieve a list of country codes with corresponding subregions',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
