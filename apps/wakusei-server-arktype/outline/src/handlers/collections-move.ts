import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCollectionsMove = os
  .route({
    method: 'POST',
    path: '/collections.move',
    tags: ['Collections'],
    summary: 'Move a collection',
    description:
      'Move a collection to a new position in the sidebar. Collections are ordered using a fractional index; provide the new index to reposition the collection relative to its siblings.',
  })
  .input(
    type({
      id: type('string.uuid').describe('Unique identifier for the collection.'),
      index: type('string').describe(
        'The fractional index to move the collection to, used for ordering in the sidebar.',
      ),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'data?': type({
        'index?': type('string').describe('The fractional index the collection was moved to.'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
