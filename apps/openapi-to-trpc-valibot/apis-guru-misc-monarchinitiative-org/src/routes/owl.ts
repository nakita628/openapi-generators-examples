import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const owlRouter = t.router({
  getOwlOntologyDlqueryQuery: t.procedure
    .input(v.object({ query: v.string() }))
    .output(v.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwlOntologySparqlQuery: t.procedure
    .input(v.object({ query: v.string() }))
    .output(v.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
