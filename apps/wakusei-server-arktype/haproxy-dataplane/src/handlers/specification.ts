import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSpecification = os
  .route({
    method: 'GET',
    path: '/specification',
    tags: ['Specification'],
    summary: 'Data Plane API Specification',
    description: 'Return Data Plane API OpenAPI specification',
    successDescription: 'Success',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
