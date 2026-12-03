import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const identifierRouter = t.router({
  getIdentifierMapperSourceTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ source: Schema.String, target: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentifierPrefixes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdentifierPrefixesContractUri: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentifierPrefixesExpandId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
