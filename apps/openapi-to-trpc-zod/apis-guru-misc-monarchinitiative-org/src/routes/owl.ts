import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const owlRouter = t.router({
  getOwlOntologyDlqueryQuery: t.procedure
    .input(z.object({ query: z.string() }))
    .output(z.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwlOntologySparqlQuery: t.procedure
    .input(z.object({ query: z.string() }))
    .output(z.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
