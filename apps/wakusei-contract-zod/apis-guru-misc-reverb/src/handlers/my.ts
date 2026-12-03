import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMyAccount = os.getMyAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMyAccount = os.putMyAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyAddresses = os.getMyAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyAddresses = os.postMyAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMyAddressesAddressId = os.putMyAddressesAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMyAddressesAddressId = os.deleteMyAddressesAddressId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyConversations = os.getMyConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyConversations = os.postMyConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyConversationsConversationIdMessages =
  os.postMyConversationsConversationIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyConversationsId = os.getMyConversationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMyConversationsId = os.putMyConversationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyCounts = os.getMyCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyCuratedSetProductProductId = os.postMyCuratedSetProductProductId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMyCuratedSetProductProductId = os.deleteMyCuratedSetProductProductId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyFeed = os.getMyFeed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyFeedCustomize = os.getMyFeedCustomize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyFeedGrid = os.getMyFeedGrid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyFeedbackReceived = os.getMyFeedbackReceived.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyFeedbackSent = os.getMyFeedbackSent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyFollows = os.getMyFollows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyFollowsArticles = os.getMyFollowsArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyFollowsArticles = os.postMyFollowsArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyFollowsBrandsSlug = os.getMyFollowsBrandsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyFollowsBrandsSlug = os.postMyFollowsBrandsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMyFollowsBrandsSlug = os.deleteMyFollowsBrandsSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyFollowsCategoriesCategorySubcategory =
  os.getMyFollowsCategoriesCategorySubcategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyFollowsCategoriesCategorySubcategory =
  os.postMyFollowsCategoriesCategorySubcategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMyFollowsCategoriesCategorySubcategory =
  os.deleteMyFollowsCategoriesCategorySubcategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyFollowsCategoriesIdentifier = os.getMyFollowsCategoriesIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMyFollowsCategoriesIdentifier = os.postMyFollowsCategoriesIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMyFollowsCategoriesIdentifier = os.deleteMyFollowsCategoriesIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMyFollowsCategoriesUuid = os.postMyFollowsCategoriesUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyFollowsCollectionsSlug = os.getMyFollowsCollectionsSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMyFollowsCollectionsSlug = os.postMyFollowsCollectionsSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMyFollowsCollectionsSlug = os.deleteMyFollowsCollectionsSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyFollowsHandpickedSlug = os.getMyFollowsHandpickedSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMyFollowsHandpickedSlug = os.postMyFollowsHandpickedSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMyFollowsHandpickedSlug = os.deleteMyFollowsHandpickedSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyFollowsSearch = os.getMyFollowsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyFollowsSearch = os.postMyFollowsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyFollowsShopsSlug = os.getMyFollowsShopsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyFollowsShopsSlug = os.postMyFollowsShopsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMyFollowsShopsSlug = os.deleteMyFollowsShopsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMyFollowsFollowId = os.deleteMyFollowsFollowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyFollowsFollowIdAlert = os.postMyFollowsFollowIdAlert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMyFollowsFollowIdAlert = os.deleteMyFollowsFollowIdAlert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyListings = os.getMyListings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyListingsDrafts = os.getMyListingsDrafts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyListingsNegotiations = os.getMyListingsNegotiations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMyListingsSlugStateEnd = os.putMyListingsSlugStateEnd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyLists = os.getMyLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyNegotiationsBuying = os.getMyNegotiationsBuying.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyNegotiationsId = os.getMyNegotiationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyNegotiationsIdAccept = os.postMyNegotiationsIdAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMyNegotiationsIdCounter = os.postMyNegotiationsIdCounter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMyNegotiationsIdDecline = os.postMyNegotiationsIdDecline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyOrdersAwaitingFeedback = os.getMyOrdersAwaitingFeedback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyOrdersBuyingAll = os.getMyOrdersBuyingAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyOrdersBuyingByUuidUuid = os.getMyOrdersBuyingByUuidUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyOrdersBuyingUnpaid = os.getMyOrdersBuyingUnpaid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyOrdersBuyingId = os.getMyOrdersBuyingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyOrdersBuyingIdMarkReceived = os.postMyOrdersBuyingIdMarkReceived.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyOrdersSellingAll = os.getMyOrdersSellingAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyOrdersSellingAwaitingShipment = os.getMyOrdersSellingAwaitingShipment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyOrdersSellingBuyerHistoryBuyerId =
  os.getMyOrdersSellingBuyerHistoryBuyerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyOrdersSellingByUuidUuid = os.getMyOrdersSellingByUuidUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyOrdersSellingUnpaid = os.getMyOrdersSellingUnpaid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyOrdersSellingId = os.getMyOrdersSellingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMyOrdersSellingIdMarkPickedUp = os.postMyOrdersSellingIdMarkPickedUp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMyOrdersSellingIdShip = os.postMyOrdersSellingIdShip.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMyOrdersSellingOrderIdRefundRequests =
  os.postMyOrdersSellingOrderIdRefundRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyPaymentsSelling = os.getMyPaymentsSelling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyPaymentsSellingId = os.getMyPaymentsSellingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyPayouts = os.getMyPayouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyPayoutsIdLineItems = os.getMyPayoutsIdLineItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyRefundRequestsSelling = os.getMyRefundRequestsSelling.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMyRefundRequestsSellingId = os.putMyRefundRequestsSellingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMyViewedListings = os.getMyViewedListings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMyWishlist = os.getMyWishlist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMyWishlistId = os.putMyWishlistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMyWishlistId = os.deleteMyWishlistId.handler(async ({ input }) => { throw new Error('Not implemented') })
