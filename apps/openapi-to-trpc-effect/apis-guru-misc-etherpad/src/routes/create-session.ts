import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const createSessionRouter = t.router({
  getCreateSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupID: Schema.optionalKey(Schema.String),
          authorID: Schema.optionalKey(Schema.String),
          validUntil: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(Schema.Struct({ sessionID: Schema.optionalKey(Schema.String) })),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupID: Schema.optionalKey(Schema.String),
          authorID: Schema.optionalKey(Schema.String),
          validUntil: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(Schema.Struct({ sessionID: Schema.optionalKey(Schema.String) })),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
