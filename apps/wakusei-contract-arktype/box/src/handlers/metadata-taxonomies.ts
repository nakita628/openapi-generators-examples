import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMetadataTaxonomies = os.postMetadataTaxonomies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetadataTaxonomiesNamespace = os.getMetadataTaxonomiesNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetadataTaxonomiesNamespaceTaxonomyKey =
  os.getMetadataTaxonomiesNamespaceTaxonomyKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMetadataTaxonomiesNamespaceTaxonomyKey =
  os.deleteMetadataTaxonomiesNamespaceTaxonomyKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMetadataTaxonomiesNamespaceTaxonomyKey =
  os.patchMetadataTaxonomiesNamespaceTaxonomyKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetadataTaxonomiesNamespaceTaxonomyKeyLevels =
  os.postMetadataTaxonomiesNamespaceTaxonomyKeyLevels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex =
  os.patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend =
  os.postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim =
  os.postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetadataTaxonomiesNamespaceTaxonomyKeyNodes =
  os.getMetadataTaxonomiesNamespaceTaxonomyKeyNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetadataTaxonomiesNamespaceTaxonomyKeyNodes =
  os.postMetadataTaxonomiesNamespaceTaxonomyKeyNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId =
  os.getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId =
  os.deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId =
  os.patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
