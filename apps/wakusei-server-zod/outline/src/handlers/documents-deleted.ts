import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DocumentSchema,
  DocumentsDeletedFilterSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../components'

export const postDocumentsDeleted = os
  .route({
    method: 'POST',
    path: '/documents.deleted',
    tags: ['Documents'],
    summary: 'List all deleted documents',
    description:
      'This method will list all deleted documents belonging to the workspace that the current user has access to.',
  })
  .input(
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        filters: z
          .array(DocumentsDeletedFilterSchema)
          .meta({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
          })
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
