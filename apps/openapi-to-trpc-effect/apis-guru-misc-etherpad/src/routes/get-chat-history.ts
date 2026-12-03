import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getChatHistoryRouter = t.router({
  getGetChatHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(
            Schema.Struct({
              messages: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    text: Schema.optionalKey(Schema.String),
                    time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    userId: Schema.optionalKey(Schema.String),
                    userName: Schema.optionalKey(Schema.String),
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
  postGetChatHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(
            Schema.Struct({
              messages: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    text: Schema.optionalKey(Schema.String),
                    time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    userId: Schema.optionalKey(Schema.String),
                    userName: Schema.optionalKey(Schema.String),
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
