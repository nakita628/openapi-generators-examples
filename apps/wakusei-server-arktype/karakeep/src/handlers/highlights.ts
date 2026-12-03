import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of items to return per page.'),
      'cursor?': CursorSchema,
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
    type({
      bookmarkId: 'string',
      startOffset: 'number',
      endOffset: 'number',
      'color?': "'yellow' | 'red' | 'green' | 'blue'",
      text: 'string | null',
      'prefix?': 'string | null',
      'suffix?': 'string | null',
      note: 'string | null',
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
  .input(type({ highlightId: HighlightIdSchema }))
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
  .input(type({ highlightId: HighlightIdSchema }))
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
    type({
      highlightId: HighlightIdSchema,
      'color?': type("'yellow' | 'red' | 'green' | 'blue'"),
      'note?': type('string | null'),
    }),
  )
  .output(HighlightSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
