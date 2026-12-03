import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const mosaikRouter = t.router({
  getMosaikBabelfee: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMosaikBabelfeeNewoffer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMosaikBabelfeeNewofferDoit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMosaikBabelfeeNewofferNewInput: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMosaikBabelfeeNotificationcheck: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMosaikBoxconsolidation: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMosaikBoxconsolidationConsolidateP2pkaddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ p2pkaddress: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMosaikTokenburn: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMosaikTokenburnGetUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMosaikTokenburnPrepare: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
