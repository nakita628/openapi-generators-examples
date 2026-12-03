import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          filters: v.pipe(
            v.array(DocumentsDeletedFilterSchema),
            v.description(
              'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
            ),
          ),
        }),
      ),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(DocumentSchema),
        policies: v.array(PolicySchema),
        pagination: PaginationSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
