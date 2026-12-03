import { os } from '@orpc/server'
import { EnrichmentGeneRequestSchema, EnrichmentRequestSchema } from '../components'

export const postEnrichmentAnnotatedGenes = os
  .route({
    method: 'POST',
    path: '/enrichment/annotatedGenes',
    tags: ['enrichment-web-service'],
    summary:
      'Return a list of genes annotated to the term.Genes are rgdids separated by comma.Species type is an integer value.term is the ontology',
  })
  .input(EnrichmentGeneRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnrichmentData = os
  .route({
    method: 'POST',
    path: '/enrichment/data',
    tags: ['enrichment-web-service'],
    summary:
      'Return a chart of ontology terms annotated to the genes.Genes are rgdids separated by comma.Species type is an integer value.Aspect is the Ontology group',
  })
  .input(EnrichmentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
