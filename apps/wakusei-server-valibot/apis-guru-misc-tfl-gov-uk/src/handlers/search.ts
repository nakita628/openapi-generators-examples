import { os } from '@orpc/server'
import * as v from 'valibot'
import { TflApiPresentationEntitiesSearchResponseSchema } from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/Search',
    tags: ['Search'],
    summary:
      'Search the site for occurrences of the query string. The maximum number of results returned is equal to the maximum page size\r\n            of 100. To return subsequent pages, use the paginated overload.',
  })
  .input(v.object({ query: v.string() }))
  .output(TflApiPresentationEntitiesSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchBusSchedules = os
  .route({
    method: 'GET',
    path: '/Search/BusSchedules',
    tags: ['Search'],
    summary: 'Searches the bus schedules folder on S3 for a given bus number.',
  })
  .input(v.object({ query: v.string() }))
  .output(TflApiPresentationEntitiesSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchMetaCategories = os
  .route({
    method: 'GET',
    path: '/Search/Meta/Categories',
    tags: ['Search'],
    summary: 'Gets the available search categories.',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchMetaSearchProviders = os
  .route({
    method: 'GET',
    path: '/Search/Meta/SearchProviders',
    tags: ['Search'],
    summary: 'Gets the available searchProvider names.',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchMetaSorts = os
  .route({
    method: 'GET',
    path: '/Search/Meta/Sorts',
    tags: ['Search'],
    summary: 'Gets the available sorting options.',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
