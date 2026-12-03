import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z
          .number()
          .meta({ description: 'Maximum number of items to return per page.' })
          .exactOptional(),
        cursor: CursorSchema.exactOptional(),
      }),
    )
    .output(PaginatedHighlightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHighlights: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHighlightsHighlightId: t.procedure
    .input(z.object({ highlightId: HighlightIdSchema }))
    .output(HighlightSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHighlightsHighlightId: t.procedure
    .input(z.object({ highlightId: HighlightIdSchema }))
    .output(HighlightSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHighlightsHighlightId: t.procedure
    .input(
      z.object({
        highlightId: HighlightIdSchema,
        color: z.enum(['yellow', 'red', 'green', 'blue']).exactOptional(),
        note: z.string().nullable().exactOptional(),
      }),
    )
    .output(HighlightSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
