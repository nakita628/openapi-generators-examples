import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOntolIdentifier = os.getOntolIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOntolIdentifier = os.postOntolIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon =
  os.getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getOntolLabeler = os.getOntolLabeler.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOntolSubgraphOntologyNode = os.getOntolSubgraphOntologyNode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOntolSubgraphOntologyNode = os.postOntolSubgraphOntologyNode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
