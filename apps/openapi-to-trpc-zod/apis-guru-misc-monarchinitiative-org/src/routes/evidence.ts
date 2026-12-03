import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationResultsSchema, GraphSchema } from '../components'

const t = initTRPC.create()

export const evidenceRouter = t.router({
  getEvidenceGraphId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(GraphSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvidenceGraphIdTable: t.procedure
    .input(z.object({ id: z.string(), is_publication: z.boolean().default(false).exactOptional() }))
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
