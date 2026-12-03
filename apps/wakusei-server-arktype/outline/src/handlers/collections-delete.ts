import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCollectionsDelete = os
  .route({
    method: 'POST',
    path: '/collections.delete',
    tags: ['Collections'],
    summary: 'Delete a collection',
    description:
      'Delete a collection and all of its documents. This action can’t be undone so please be careful.',
  })
  .input(
    type({
      id: 'string.uuid',
      'reason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
        ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
