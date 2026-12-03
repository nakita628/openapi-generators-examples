import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSpecification = os
  .route({
    method: 'GET',
    path: '/specification',
    tags: ['Specification'],
    summary: 'Data Plane API Specification',
    description: 'Return Data Plane API OpenAPI specification',
    successDescription: 'Success',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
