import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaxonomies = os.getTaxonomies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaxonomiesViewTaxonomyId = os.getTaxonomiesViewTaxonomyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTaxonomiesEnableTaxonomyId = os.postTaxonomiesEnableTaxonomyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTaxonomiesDisableTaxonomyId = os.postTaxonomiesDisableTaxonomyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTaxonomiesUpdate = os.postTaxonomiesUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaxonomiesTaxonomyTagsTaxonomyId = os.getTaxonomiesTaxonomyTagsTaxonomyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTaxonomiesExportTaxonomyId = os.getTaxonomiesExportTaxonomyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
