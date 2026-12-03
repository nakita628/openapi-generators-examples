import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeEntityResponseSchema } from '../components'

export const getDescribeEntityCatalogEntityId = os
  .route({
    method: 'GET',
    path: '/DescribeEntity#catalog&entityId',
    description: 'Returns the metadata and content of the entity.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      catalog: v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
      entityId: v.pipe(v.string(), v.regex(/^[\w\-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
  )
  .output(DescribeEntityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
