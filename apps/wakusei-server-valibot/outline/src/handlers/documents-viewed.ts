import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      v.object({
        sort: v.pipe(
          v.optional(v.picklist(['updatedAt', 'createdAt']), 'updatedAt'),
          v.description(
            'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
          ),
        ),
        direction: v.pipe(
          v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
          v.metadata({ examples: ['DESC'] }),
        ),
      }),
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
