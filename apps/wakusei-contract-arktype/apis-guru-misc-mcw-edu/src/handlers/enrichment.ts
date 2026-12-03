import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEnrichmentAnnotatedGenes = os.postEnrichmentAnnotatedGenes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEnrichmentData = os.postEnrichmentData.handler(async ({ input }) => { throw new Error('Not implemented') })
