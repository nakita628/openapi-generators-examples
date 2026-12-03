import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBioentitysetAssociations = os.getBioentitysetAssociations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBioentitysetDescriptorCounts = os.getBioentitysetDescriptorCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBioentitysetGraph = os.getBioentitysetGraph.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBioentitysetHomologs = os.getBioentitysetHomologs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBioentitysetOverrepresentation = os.getBioentitysetOverrepresentation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBioentitysetSlimmerAnatomy = os.getBioentitysetSlimmerAnatomy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBioentitysetSlimmerFunction = os.getBioentitysetSlimmerFunction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBioentitysetSlimmerPhenotype = os.getBioentitysetSlimmerPhenotype.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
