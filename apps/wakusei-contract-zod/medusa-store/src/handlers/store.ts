import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postStoreCarts = os.postStoreCarts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreCartsId = os.getStoreCartsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreCartsId = os.postStoreCartsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreCartsIdComplete = os.postStoreCartsIdComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreCartsIdCustomer = os.postStoreCartsIdCustomer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreCartsIdGiftCards = os.postStoreCartsIdGiftCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteStoreCartsIdGiftCards = os.deleteStoreCartsIdGiftCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreCartsIdLineItems = os.postStoreCartsIdLineItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreCartsIdLineItemsLineId = os.postStoreCartsIdLineItemsLineId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteStoreCartsIdLineItemsLineId = os.deleteStoreCartsIdLineItemsLineId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreCartsIdPromotions = os.postStoreCartsIdPromotions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteStoreCartsIdPromotions = os.deleteStoreCartsIdPromotions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreCartsIdShippingMethods = os.postStoreCartsIdShippingMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreCartsIdStoreCredits = os.postStoreCartsIdStoreCredits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreCartsIdTaxes = os.postStoreCartsIdTaxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreCollections = os.getStoreCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreCollectionsId = os.getStoreCollectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreCurrencies = os.getStoreCurrencies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreCurrenciesCode = os.getStoreCurrenciesCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreCustomers = os.postStoreCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreCustomersMe = os.getStoreCustomersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreCustomersMe = os.postStoreCustomersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreCustomersMeAddresses = os.getStoreCustomersMeAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreCustomersMeAddresses = os.postStoreCustomersMeAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStoreCustomersMeAddressesAddressId =
  os.getStoreCustomersMeAddressesAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreCustomersMeAddressesAddressId =
  os.postStoreCustomersMeAddressesAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStoreCustomersMeAddressesAddressId =
  os.deleteStoreCustomersMeAddressesAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreGiftCardsIdOrCode = os.getStoreGiftCardsIdOrCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStoreLocales = os.getStoreLocales.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreOrders = os.getStoreOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreOrdersId = os.getStoreOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreOrdersIdTransferAccept = os.postStoreOrdersIdTransferAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreOrdersIdTransferCancel = os.postStoreOrdersIdTransferCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreOrdersIdTransferDecline = os.postStoreOrdersIdTransferDecline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreOrdersIdTransferRequest = os.postStoreOrdersIdTransferRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStorePaymentCollections = os.postStorePaymentCollections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStorePaymentCollectionsIdPaymentSessions =
  os.postStorePaymentCollectionsIdPaymentSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStorePaymentCollectionsIdPaymentSessionsSessionId =
  os.postStorePaymentCollectionsIdPaymentSessionsSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStorePaymentProviders = os.getStorePaymentProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreProductCategories = os.getStoreProductCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStoreProductCategoriesId = os.getStoreProductCategoriesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStoreProductOptions = os.getStoreProductOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreProductOptionsId = os.getStoreProductOptionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreProductTags = os.getStoreProductTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreProductTagsId = os.getStoreProductTagsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreProductTypes = os.getStoreProductTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreProductTypesId = os.getStoreProductTypesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreProductVariants = os.getStoreProductVariants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreProducts = os.getStoreProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreProductsId = os.getStoreProductsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreRegions = os.getStoreRegions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreRegionsId = os.getStoreRegionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreReturnReasons = os.getStoreReturnReasons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreReturnReasonsId = os.getStoreReturnReasonsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreReturns = os.postStoreReturns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreSearch = os.postStoreSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoreShippingOptions = os.getStoreShippingOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoreShippingOptionsIdCalculate = os.postStoreShippingOptionsIdCalculate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStoreStoreCreditAccounts = os.getStoreStoreCreditAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoreStoreCreditAccountsClaim = os.postStoreStoreCreditAccountsClaim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStoreStoreCreditAccountsId = os.getStoreStoreCreditAccountsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
