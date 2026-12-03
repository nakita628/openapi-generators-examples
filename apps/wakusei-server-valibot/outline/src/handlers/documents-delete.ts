import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        v.metadata({ examples: ['hDYep1TPAM'] }),
      ),
      permanent: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      reason: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
          v.description(
            'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
