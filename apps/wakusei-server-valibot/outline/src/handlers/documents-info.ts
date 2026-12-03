import { os } from '@orpc/server'
import * as v from 'valibot'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsInfo = os
  .route({
    method: 'POST',
    path: '/documents.info',
    tags: ['Documents'],
    summary: 'Retrieve a document',
    description:
      'Retrieve a document by its `UUID`, `urlId`, or `shareId`. At least one of these parameters must be provided.',
  })
  .input(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        shareId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Unique identifier for a document share, a shareId may be used in place of a document UUID',
          ),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
