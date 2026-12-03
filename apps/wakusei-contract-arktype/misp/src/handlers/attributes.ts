import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAttributesRestSearch = os.postAttributesRestSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAttributesAddEventId = os.postAttributesAddEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAttributesEditAttributeId = os.putAttributesEditAttributeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAttributesDeleteAttributeId = os.deleteAttributesDeleteAttributeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAttributesRestoreAttributeId = os.postAttributesRestoreAttributeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAttributesAddTagAttributeIdTagIdLocalLocal =
  os.postAttributesAddTagAttributeIdTagIdLocalLocal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAttributesRemoveTagAttributeIdTagId =
  os.postAttributesRemoveTagAttributeIdTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAttributes = os.getAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAttributesViewAttributeId = os.getAttributesViewAttributeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAttributesGetAttributeByB64ValueBase64Value =
  os.getAttributesGetAttributeByB64ValueBase64Value.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAttributesAttributeStatisticsContextPercentage =
  os.getAttributesAttributeStatisticsContextPercentage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAttributesDescribeTypes = os.getAttributesDescribeTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAttributesEnrichAttributeId = os.postAttributesEnrichAttributeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
