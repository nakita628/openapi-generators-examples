import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionSchema, PolicySchema } from '../components'

export const postCollectionsArchive = os
  .route({
    method: 'POST',
    path: '/collections.archive',
    tags: ['Collections'],
    summary: 'Archive a collection',
    description:
      'Archiving a collection hides it, and all of the documents within it, from the sidebar and search results. Archived collections can be restored at a later date.',
  })
  .input(
    type({
      id: type('string.uuid').describe('Unique identifier for the collection.'),
      'reason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
        ),
    }),
  )
  .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
