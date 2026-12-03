import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'reason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
        ),
    }),
  )
  .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
