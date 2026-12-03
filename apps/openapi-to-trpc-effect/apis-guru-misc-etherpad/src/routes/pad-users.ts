import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const padUsersRouter = t.router({
  getPadUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(
            Schema.Struct({
              padUsers: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    colorId: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
  postPadUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          data: Schema.optionalKey(
            Schema.Struct({
              padUsers: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    colorId: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
