import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentSchema, PaginationSchema, PolicySchema } from '../components'

export const postDocumentsViewed = os
  .route({
    method: 'POST',
    path: '/documents.viewed',
    tags: ['Documents'],
    summary: 'List all recently viewed documents',
    description: 'This method will list all documents recently viewed by the current user.',
  })
  .input(
    z.intersection(
      PaginationSchema,
      z.object({
        sort: z
          .enum(['updatedAt', 'createdAt'])
          .default('updatedAt')
          .meta({
            description:
              'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
          })
          .exactOptional(),
        direction: z
          .enum(['ASC', 'DESC'])
          .default('DESC')
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(DocumentSchema).exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
