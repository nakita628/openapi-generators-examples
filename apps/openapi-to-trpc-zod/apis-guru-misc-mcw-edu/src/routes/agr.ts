import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const agrRouter = t.router({
  getAgrAffectedGenomicModelsTaxonId: t.procedure
    .input(z.object({ taxonId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgrAllelesTaxonId: t.procedure.input(z.object({ taxonId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrExpressionTaxonId: t.procedure.input(z.object({ taxonId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrPhenotypesTaxonId: t.procedure.input(z.object({ taxonId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrVariantsTaxonId: t.procedure.input(z.object({ taxonId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrTaxonId: t.procedure.input(z.object({ taxonId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
