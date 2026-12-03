import { os } from '@orpc/server'
import * as v from 'valibot'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsUnpublish = os
  .route({
    method: 'POST',
    path: '/documents.unpublish',
    tags: ['Documents'],
    summary: 'Unpublish a document',
    description:
      'Unpublishing a document moves it back to a draft status and out of the collection.',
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
      detach: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether to detach the document from the collection'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
