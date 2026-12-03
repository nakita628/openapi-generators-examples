import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CursorSchema,
  HighlightIdSchema,
  HighlightSchema,
  PaginatedHighlightsSchema,
} from '../components'

const t = initTRPC.create()

export const highlightsRouter = t.router({
  getHighlights: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.description('Maximum number of items to return per page.')),
          cursor: CursorSchema,
        }),
      ),
    )
    .output(PaginatedHighlightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHighlights: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHighlightsHighlightId: t.procedure
    .input(v.object({ highlightId: HighlightIdSchema }))
    .output(HighlightSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHighlightsHighlightId: t.procedure
    .input(v.object({ highlightId: HighlightIdSchema }))
    .output(HighlightSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHighlightsHighlightId: t.procedure
    .input(
      v.object({
        highlightId: HighlightIdSchema,
        color: v.optional(v.picklist(['yellow', 'red', 'green', 'blue'])),
        note: v.optional(v.nullable(v.string())),
      }),
    )
    .output(HighlightSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
