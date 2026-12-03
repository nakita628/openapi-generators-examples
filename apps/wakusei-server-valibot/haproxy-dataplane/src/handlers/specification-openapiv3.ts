import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSpecificationOpenapiv3 = os
  .route({
    method: 'GET',
    path: '/specification_openapiv3',
    tags: ['SpecificationOpenapiv3'],
    summary: 'Data Plane API v3 Specification',
    description: 'Return Data Plane API OpenAPI v3 specification',
    successDescription: 'Success',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
