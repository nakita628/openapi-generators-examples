import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTags = os.getTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTags = os.postTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsCount = os.getTagsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagId = os.getTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsTagId = os.deleteTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagIdDatapoints = os.getTagsTagIdDatapoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsTagIdDatapoints = os.deleteTagsTagIdDatapoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTagsTagIdDatapointsCount = os.getTagsTagIdDatapointsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTagsTagIdDatapointsPatch = os.putTagsTagIdDatapointsPatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTagsTagIdGroups = os.getTagsTagIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTagsTagIdGroups = os.deleteTagsTagIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsTagIdGroupsCount = os.getTagsTagIdGroupsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTagsTagIdGroupsPatch = os.putTagsTagIdGroupsPatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTagsTagIdName = os.putTagsTagIdName.handler(async ({ input }) => { throw new Error('Not implemented') })
