import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListServiceVersionsResponseSchema } from '../components'

export const getServiceVersions = os
  .route({
    method: 'GET',
    path: '/service_versions',
    tags: ['Service'],
    summary: 'List service versions',
    successDescription: 'Response',
  })
  .input(type({ 'visible_until?': type("'end-of-availability' | 'end-of-life'") }))
  .output(ListServiceVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
