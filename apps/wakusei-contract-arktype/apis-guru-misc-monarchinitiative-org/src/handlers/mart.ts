import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMartCaseObjectCategoryTaxon = os.getMartCaseObjectCategoryTaxon.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMartDiseaseObjectCategoryTaxon = os.getMartDiseaseObjectCategoryTaxon.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMartGeneObjectCategoryTaxon = os.getMartGeneObjectCategoryTaxon.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMartOrthologTaxon1Taxon2 = os.getMartOrthologTaxon1Taxon2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMartParalogTaxon1Taxon2 = os.getMartParalogTaxon1Taxon2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
