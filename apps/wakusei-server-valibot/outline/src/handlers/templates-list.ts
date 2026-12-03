import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaginationSchema, PolicySchema, SortingSchema, TemplateSchema } from '../components'

export const postTemplatesList = os
  .route({
    method: 'POST',
    path: '/templates.list',
    tags: ['Templates'],
    summary: 'List all templates',
    description:
      'List all templates available to the current user. Optionally filter by collection. Templates not associated with a collection are workspace-wide.',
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
          query: v.pipe(v.string(), v.description('Search query to filter templates by title')),
        }),
      ),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(TemplateSchema),
        policies: v.array(PolicySchema),
        pagination: PaginationSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
