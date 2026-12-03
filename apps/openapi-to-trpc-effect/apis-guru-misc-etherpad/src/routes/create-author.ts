import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const createAuthorRouter = t.router({
  getCreateAuthor: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateAuthor: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
