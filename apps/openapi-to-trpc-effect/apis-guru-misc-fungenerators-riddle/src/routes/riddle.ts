import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const riddleRouter = t.router({
  getRiddle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRiddle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ question: Schema.String, category: Schema.String, answer: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRiddle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ question: Schema.String, category: Schema.String, answer: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRiddle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiddleRandom: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiddleSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
