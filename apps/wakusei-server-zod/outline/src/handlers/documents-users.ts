import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationSchema, PolicySchema, UserSchema } from '../components'

export const postDocumentsUsers = os
  .route({
    method: 'POST',
    path: '/documents.users',
    tags: ['Documents'],
    summary: 'List document users',
    description:
      'All users with access to a document. To list only users with direct membership to the document use `documents.memberships`',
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
      query: z
        .string()
        .meta({ description: 'If set, will filter the results by user name.' })
        .exactOptional(),
      userId: z
        .uuid()
        .meta({ description: 'If set, will filter the results to a specific user.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(UserSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
