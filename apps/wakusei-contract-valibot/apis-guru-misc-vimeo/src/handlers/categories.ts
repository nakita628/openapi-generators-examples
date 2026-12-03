import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCategories = os.getCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesCategory = os.getCategoriesCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesCategoryChannels = os.getCategoriesCategoryChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCategoriesCategoryGroups = os.getCategoriesCategoryGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCategoriesCategoryVideos = os.getCategoriesCategoryVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCategoriesCategoryVideosVideoId = os.getCategoriesCategoryVideosVideoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
