import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOntologySharedSubjectObject = os.getOntologySharedSubjectObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOntologySubsetId = os.getOntologySubsetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOntologyTermId = os.getOntologyTermId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOntologyTermIdGraph = os.getOntologyTermIdGraph.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOntologyTermIdSubgraph = os.getOntologyTermIdSubgraph.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOntologyTermIdSubsets = os.getOntologyTermIdSubsets.handler(async ({ input }) => { throw new Error('Not implemented') })
