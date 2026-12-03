import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
      reason: z
        .string()
        .max(2000)
        .nullable()
        .meta({
          description:
            'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: DocumentSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
