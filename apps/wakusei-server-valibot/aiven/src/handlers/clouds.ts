import { os } from '@orpc/server'
import { ListCloudsResponseSchema } from '../components'

export const getClouds = os
  .route({
    method: 'GET',
    path: '/clouds',
    tags: ['Cloud_platforms'],
    summary: 'List cloud platforms',
    description: '<p>Returns a list of available cloud platforms.</p>',
    successDescription: 'Response',
  })
  .output(ListCloudsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
