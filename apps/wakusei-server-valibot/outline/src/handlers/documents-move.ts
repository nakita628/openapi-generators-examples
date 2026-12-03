import { os } from '@orpc/server'
import * as v from 'valibot'
import { CollectionSchema, DocumentSchema, PolicySchema } from '../components'

export const postDocumentsMove = os
  .route({
    method: 'POST',
    path: '/documents.move',
    tags: ['Documents'],
    summary: 'Move a document',
    description:
      'Move a document to a new location or collection. If no parent document is provided, the document will be moved to the collection root.',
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
      collectionId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      parentDocumentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      index: v.optional(
        v.pipe(v.number(), v.description('The position index in the collection structure')),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({ documents: v.array(DocumentSchema), collections: v.array(CollectionSchema) }),
        ),
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
