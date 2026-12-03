import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CursorSchema,
  HighlightIdSchema,
  HighlightSchema,
  PaginatedHighlightsSchema,
} from '../components'

export const getHighlights = os
  .route({
    method: 'GET',
    path: '/highlights',
    tags: ['Highlights'],
    summary: 'Get all highlights',
    description:
      'Retrieve a paginated list of all highlights across all bookmarks for the authenticated user.',
    successDescription: 'A paginated list of highlights.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Maximum number of items to return per page.' })
        .exactOptional(),
      cursor: CursorSchema.exactOptional(),
    }),
  )
  .output(PaginatedHighlightsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHighlights = os
  .route({
    method: 'POST',
    path: '/highlights',
    tags: ['Highlights'],
    summary: 'Create a new highlight',
    description:
      "Create a new text highlight on a bookmark. Highlights are defined by character offsets within the bookmark's content and support color coding.",
    successStatus: 201,
    successDescription: 'The created highlight.',
  })
  .input(
    z.object({
      bookmarkId: z.string(),
      startOffset: z.number(),
      endOffset: z.number(),
      color: z.enum(['yellow', 'red', 'green', 'blue']).default('yellow').exactOptional(),
      text: z.string().nullable(),
      prefix: z.string().nullable().exactOptional(),
      suffix: z.string().nullable().exactOptional(),
      note: z.string().nullable(),
    }),
  )
  .output(HighlightSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHighlightsHighlightId = os
  .route({
    method: 'GET',
    path: '/highlights/{highlightId}',
    tags: ['Highlights'],
    summary: 'Get a single highlight',
    description: 'Retrieve a single highlight by its ID.',
    successDescription: 'The requested highlight.',
  })
  .input(z.object({ highlightId: HighlightIdSchema }))
  .output(HighlightSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHighlightsHighlightId = os
  .route({
    method: 'DELETE',
    path: '/highlights/{highlightId}',
    tags: ['Highlights'],
    summary: 'Delete a highlight',
    description: 'Delete a highlight by its ID.',
    successDescription: 'The deleted highlight is returned.',
  })
  .input(z.object({ highlightId: HighlightIdSchema }))
  .output(HighlightSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchHighlightsHighlightId = os
  .route({
    method: 'PATCH',
    path: '/highlights/{highlightId}',
    tags: ['Highlights'],
    summary: 'Update a highlight',
    description: 'Partially update a highlight. Supports changing the color or note.',
    successDescription: 'The updated highlight.',
  })
  .input(
    z.object({
      highlightId: HighlightIdSchema,
      color: z.enum(['yellow', 'red', 'green', 'blue']).exactOptional(),
      note: z.string().nullable().exactOptional(),
    }),
  )
  .output(HighlightSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
