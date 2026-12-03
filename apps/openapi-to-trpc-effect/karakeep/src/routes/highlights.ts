import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Maximum number of items to return per page.' }),
          ),
          cursor: Schema.optionalKey(CursorSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedHighlightsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHighlights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmarkId: Schema.String,
          startOffset: Schema.Number,
          endOffset: Schema.Number,
          color: Schema.Literals(['yellow', 'red', 'green', 'blue']).pipe(
            Schema.withDecodingDefault(Effect.succeed('yellow')),
          ),
          text: Schema.NullOr(Schema.String),
          prefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
          suffix: Schema.optionalKey(Schema.NullOr(Schema.String)),
          note: Schema.NullOr(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HighlightSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHighlightsHighlightId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })))
    .output(Schema.toStandardSchemaV1(HighlightSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHighlightsHighlightId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ highlightId: HighlightIdSchema })))
    .output(Schema.toStandardSchemaV1(HighlightSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHighlightsHighlightId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          highlightId: HighlightIdSchema,
          color: Schema.optionalKey(Schema.Literals(['yellow', 'red', 'green', 'blue'])),
          note: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HighlightSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
