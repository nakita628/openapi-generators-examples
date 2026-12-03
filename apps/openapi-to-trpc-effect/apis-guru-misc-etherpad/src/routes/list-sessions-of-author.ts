import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const listSessionsOfAuthorRouter = t.router({
  getListSessionsOfAuthor: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(
            Schema.Struct({
              sessions: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    authorID: Schema.optionalKey(Schema.String),
                    groupID: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                    validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            }),
          ),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListSessionsOfAuthor: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(
            Schema.Struct({
              sessions: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    authorID: Schema.optionalKey(Schema.String),
                    groupID: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                    validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            }),
          ),
          message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
