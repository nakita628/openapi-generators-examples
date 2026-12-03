import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Maximum number of items to return per page.'),
        ),
      ),
      cursor: v.optional(CursorSchema),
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
    v.object({
      bookmarkId: v.string(),
      startOffset: v.number(),
      endOffset: v.number(),
      color: v.optional(v.picklist(['yellow', 'red', 'green', 'blue']), 'yellow'),
      text: v.nullable(v.string()),
      prefix: v.optional(v.nullable(v.string())),
      suffix: v.optional(v.nullable(v.string())),
      note: v.nullable(v.string()),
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
  .input(v.object({ highlightId: HighlightIdSchema }))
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
  .input(v.object({ highlightId: HighlightIdSchema }))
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
    v.object({
      highlightId: HighlightIdSchema,
      color: v.optional(v.picklist(['yellow', 'red', 'green', 'blue'])),
      note: v.optional(v.nullable(v.string())),
    }),
  )
  .output(HighlightSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
