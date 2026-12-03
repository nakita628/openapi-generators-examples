import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1BrandsPid = os.getV1BrandsPid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BrandsPidFranchises = os.getV1BrandsPidFranchises.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EpisodesPid = os.getV1EpisodesPid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EpisodesPidAncestors = os.getV1EpisodesPidAncestors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EpisodesPidFormats = os.getV1EpisodesPidFormats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EpisodesPidGenreGroups = os.getV1EpisodesPidGenreGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ImagesPid = os.getV1ImagesPid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1MasterBrandsMbid = os.getV1MasterBrandsMbid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PromotionsPid = os.getV1PromotionsPid.handler(async ({ input }) => { throw new Error('Not implemented') })
