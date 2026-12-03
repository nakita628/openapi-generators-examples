import { initTRPC, TRPCError } from '@trpc/server'
import { EnrichmentGeneRequestSchema, EnrichmentRequestSchema } from '../components'

const t = initTRPC.create()

export const enrichmentRouter = t.router({
  postEnrichmentAnnotatedGenes: t.procedure.input(EnrichmentGeneRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEnrichmentData: t.procedure.input(EnrichmentRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
