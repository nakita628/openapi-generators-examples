import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDocumentsDelete = os
  .route({
    method: 'POST',
    path: '/documents.delete',
    tags: ['Documents'],
    summary: 'Delete a document',
    description:
      'Deleting a document moves it to the trash. If not restored within 30 days it is permanently deleted.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'permanent?': type('boolean').describe(
        'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
      ),
      'reason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
        ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
