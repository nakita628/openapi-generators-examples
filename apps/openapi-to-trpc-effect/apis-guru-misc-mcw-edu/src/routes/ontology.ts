import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ontologyRouter = t.router({
  getOntologyOntAccId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermAccId1AccId2: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ accId1: Schema.String, accId2: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermAccId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
