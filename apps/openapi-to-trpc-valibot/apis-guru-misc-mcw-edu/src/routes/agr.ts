import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const agrRouter = t.router({
  getAgrAffectedGenomicModelsTaxonId: t.procedure
    .input(v.object({ taxonId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgrAllelesTaxonId: t.procedure.input(v.object({ taxonId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrExpressionTaxonId: t.procedure.input(v.object({ taxonId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrPhenotypesTaxonId: t.procedure.input(v.object({ taxonId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrVariantsTaxonId: t.procedure.input(v.object({ taxonId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrTaxonId: t.procedure.input(v.object({ taxonId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
