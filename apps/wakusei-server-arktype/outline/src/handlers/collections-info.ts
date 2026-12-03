import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionSchema, PolicySchema } from '../components'

export const postCollectionsInfo = os
  .route({
    method: 'POST',
    path: '/collections.info',
    tags: ['Collections'],
    summary: 'Retrieve a collection',
    description: 'Retrieve the details of a collection by its unique identifier.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the collection.') }))
  .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
