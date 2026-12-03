import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const owlRouter = t.router({
  getOwlOntologyDlqueryQuery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwlOntologySparqlQuery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
