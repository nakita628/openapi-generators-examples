import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const copyPadWithoutHistoryRouter = t.router({
  getCopyPadWithoutHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceID: Schema.optionalKey(Schema.String),
          destinationID: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCopyPadWithoutHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceID: Schema.optionalKey(Schema.String),
          destinationID: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
