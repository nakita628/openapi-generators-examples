import { os } from '@orpc/server'
import * as v from 'valibot'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsDuplicate = os
  .route({
    method: 'POST',
    path: '/documents.duplicate',
    tags: ['Documents'],
    summary: 'Duplicate a document',
    description:
      'This method allows you to duplicate an existing document and optionally all of its child documents.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('New title for the duplicated document'),
        ),
      ),
      recursive: v.optional(
        v.pipe(v.boolean(), v.description('Whether child documents should also be duplicated')),
      ),
      publish: v.optional(
        v.pipe(v.boolean(), v.description('Whether the new document should be published')),
      ),
      collectionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the collection the document should be copied to'),
        ),
      ),
      parentDocumentId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the parent document the document should be copied to'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(v.object({ documents: v.array(DocumentSchema) })),
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
