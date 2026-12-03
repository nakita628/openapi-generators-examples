import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeChangeSetResponseSchema } from '../components'

export const getDescribeChangeSetCatalogChangeSetId = os
  .route({
    method: 'GET',
    path: '/DescribeChangeSet#catalog&changeSetId',
    description: 'Provides information about a given change set.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      catalog: v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
      changeSetId: v.pipe(
        v.string(),
        v.regex(/^[\w\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  )
  .output(DescribeChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
