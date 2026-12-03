import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationResultsSchema, GraphSchema } from '../components'

const t = initTRPC.create()

export const evidenceRouter = t.router({
  getEvidenceGraphId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(GraphSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvidenceGraphIdTable: t.procedure
    .input(v.object({ id: v.string(), is_publication: v.optional(v.boolean(), false) }))
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
