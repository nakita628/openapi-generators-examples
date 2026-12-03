import { os } from '@orpc/server'
import * as v from 'valibot'
import { FiltersSchema } from '../components'

export const getFilters = os
  .route({
    method: 'GET',
    path: '/filters',
    tags: ['Utility'],
    summary: 'Lists available filters',
    description: 'Returns a list of all the valid filters to construct API calls.\n',
    successDescription: 'Successful response.',
  })
  .output(FiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiltersEndpoint = os
  .route({
    method: 'GET',
    path: '/filters/{endpoint}',
    tags: ['Utility'],
    summary: 'Lists available filters for specific endpoint',
    description:
      'Returns a list of all the valid filters for a given endpoint to construct API calls.\n',
    successDescription: 'Successful response.',
  })
  .input(v.object({ endpoint: v.picklist(['entries', 'inflections', 'translations']) }))
  .output(FiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
