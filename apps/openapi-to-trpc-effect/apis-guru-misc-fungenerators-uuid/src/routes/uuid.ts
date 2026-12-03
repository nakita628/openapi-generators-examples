import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const uuidRouter = t.router({
  getUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuidstr: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUuidVersionVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          version: Schema.Number.check(Schema.isInt()),
          type: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
