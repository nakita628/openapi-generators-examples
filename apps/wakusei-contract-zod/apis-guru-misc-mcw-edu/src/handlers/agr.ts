import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAgrAffectedGenomicModelsTaxonId = os.getAgrAffectedGenomicModelsTaxonId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAgrAllelesTaxonId = os.getAgrAllelesTaxonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgrExpressionTaxonId = os.getAgrExpressionTaxonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgrPhenotypesTaxonId = os.getAgrPhenotypesTaxonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgrVariantsTaxonId = os.getAgrVariantsTaxonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgrTaxonId = os.getAgrTaxonId.handler(async ({ input }) => { throw new Error('Not implemented') })
