import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListings = os.getListings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListings = os.postListings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListingsAll = os.getListingsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListingsFacetsSellerLocation = os.getListingsFacetsSellerLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getListingsIdNegotiation = os.getListingsIdNegotiation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListingsIdOffer = os.postListingsIdOffer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListingsListingIdBump = os.getListingsListingIdBump.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListingsListingIdBumpBudgetType = os.postListingsListingIdBumpBudgetType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postListingsListingIdConversations = os.postListingsListingIdConversations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getListingsListingIdImages = os.getListingsListingIdImages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteListingsListingIdImagesImageId = os.deleteListingsListingIdImagesImageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getListingsListingIdSales = os.getListingsListingIdSales.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getListingsSlug = os.getListingsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListingsSlug = os.putListingsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteListingsSlug = os.deleteListingsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListingsSlugEdit = os.getListingsSlugEdit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListingsSlugFlag = os.postListingsSlugFlag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListingsSlugReviews = os.getListingsSlugReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListingsSlugReviews = os.postListingsSlugReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListingsSlugSimilarListings = os.getListingsSlugSimilarListings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
