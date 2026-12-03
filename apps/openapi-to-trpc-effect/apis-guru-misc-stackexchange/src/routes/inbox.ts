import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const inboxRouter = t.router({
  getInbox: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxUnread: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
