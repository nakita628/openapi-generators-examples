import { os } from '@orpc/server'
import * as v from 'valibot'
import { DocumentSchema, PaginationSchema, PolicySchema, StarSchema } from '../components'

export const postStarsList = os
  .route({
    method: 'POST',
    path: '/stars.list',
    tags: ['Stars'],
    summary: 'List all stars',
    description:
      'List all starred documents for the authenticated user. Stars allow users to bookmark important documents for quick access in the sidebar.',
  })
  .input(PaginationSchema)
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({ stars: v.array(StarSchema), documents: v.array(DocumentSchema) }),
        ),
        pagination: PaginationSchema,
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
