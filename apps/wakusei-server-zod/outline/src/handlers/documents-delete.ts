import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
      permanent: z
        .boolean()
        .meta({
          description:
            'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
          examples: [false],
        })
        .exactOptional(),
      reason: z
        .string()
        .max(2000)
        .nullable()
        .meta({
          description:
            'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
