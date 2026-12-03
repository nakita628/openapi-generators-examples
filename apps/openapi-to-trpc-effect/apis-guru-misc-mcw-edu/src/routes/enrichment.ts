import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnrichmentGeneRequestSchema, EnrichmentRequestSchema } from '../components'

const t = initTRPC.create()

export const enrichmentRouter = t.router({
  postEnrichmentAnnotatedGenes: t.procedure
    .input(Schema.toStandardSchemaV1(EnrichmentGeneRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentData: t.procedure
    .input(Schema.toStandardSchemaV1(EnrichmentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
