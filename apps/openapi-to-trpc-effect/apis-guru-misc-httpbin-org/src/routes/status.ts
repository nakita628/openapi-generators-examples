import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatusCodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStatusCodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusCodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusCodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStatusCodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  traceStatusCodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
