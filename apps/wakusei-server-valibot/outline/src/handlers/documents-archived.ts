import { os } from '@orpc/server'
import * as v from 'valibot'
import { DocumentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

export const postDocumentsArchived = os
  .route({
    method: 'POST',
    path: '/documents.archived',
    tags: ['Documents'],
    summary: 'List all archived documents',
    description:
      'This method will list all archived documents belonging to the workspace that the current user has access to.',
  })
  .input(
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          collectionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Optionally filter to a specific collection'),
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
