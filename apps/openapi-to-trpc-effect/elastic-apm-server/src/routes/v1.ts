import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Metrics: t.procedure.input(Schema.toStandardSchemaV1(Schema.Struct({}))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Traces: t.procedure.input(Schema.toStandardSchemaV1(Schema.Struct({}))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Logs: t.procedure.input(Schema.toStandardSchemaV1(Schema.Struct({}))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
