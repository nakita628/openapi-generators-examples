import { os } from '@orpc/server'
import { type } from 'arktype'
import { TflApiPresentationEntitiesPlaceSchema } from '../components'

export const getBikePoint = os
  .route({
    method: 'GET',
    path: '/BikePoint',
    tags: ['BikePoint'],
    summary:
      'Gets all bike point locations. The Place object has an addtionalProperties array which contains the nbBikes, nbDocks and nbSpaces\r\n            numbers which give the status of the BikePoint. A mismatch in these numbers i.e. nbDocks - (nbBikes + nbSpaces) != 0 indicates broken docks.',
  })
  .output(type(TflApiPresentationEntitiesPlaceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBikePointSearch = os
  .route({
    method: 'GET',
    path: '/BikePoint/Search',
    tags: ['BikePoint'],
    summary:
      "Search for bike stations by their name, a bike point's name often contains information about the name of the street\r\n            or nearby landmarks, for example. Note that the search result does not contain the PlaceProperties i.e. the status\r\n            or occupancy of the BikePoint, to get that information you should retrieve the BikePoint by its id on /BikePoint/id.",
  })
  .input(type({ query: type('string') }))
  .output(type(TflApiPresentationEntitiesPlaceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBikePointId = os
  .route({
    method: 'GET',
    path: '/BikePoint/{id}',
    tags: ['BikePoint'],
    summary: 'Gets the bike point with the given id.',
  })
  .input(type({ id: type('string') }))
  .output(TflApiPresentationEntitiesPlaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
