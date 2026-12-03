import { os } from '@orpc/server'
import * as v from 'valibot'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsArchive = os
  .route({
    method: 'POST',
    path: '/documents.archive',
    tags: ['Documents'],
    summary: 'Archive a document',
    description:
      'Archiving a document allows outdated information to be moved out of sight whilst retaining the ability to optionally search and restore it later.',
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
      reason: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
          v.description(
            'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
