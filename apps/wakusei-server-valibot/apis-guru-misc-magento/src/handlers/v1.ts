import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnalyticsDataLinkInterfaceSchema,
  AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema,
  AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema,
  BundleDataLinkInterfaceSchema,
  BundleDataOptionInterfaceSchema,
  BundleDataOptionTypeInterfaceSchema,
  CatalogDataBasePriceInterfaceSchema,
  CatalogDataCategoryAttributeInterfaceSchema,
  CatalogDataCategoryAttributeSearchResultsInterfaceSchema,
  CatalogDataCategoryInterfaceSchema,
  CatalogDataCategoryProductLinkInterfaceSchema,
  CatalogDataCategorySearchResultsInterfaceSchema,
  CatalogDataCategoryTreeInterfaceSchema,
  CatalogDataCostInterfaceSchema,
  CatalogDataPriceUpdateResultInterfaceSchema,
  CatalogDataProductAttributeInterfaceSchema,
  CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
  CatalogDataProductAttributeSearchResultsInterfaceSchema,
  CatalogDataProductAttributeTypeInterfaceSchema,
  CatalogDataProductCustomOptionInterfaceSchema,
  CatalogDataProductCustomOptionTypeInterfaceSchema,
  CatalogDataProductInterfaceSchema,
  CatalogDataProductLinkAttributeInterfaceSchema,
  CatalogDataProductLinkInterfaceSchema,
  CatalogDataProductLinkTypeInterfaceSchema,
  CatalogDataProductRenderSearchResultsInterfaceSchema,
  CatalogDataProductSearchResultsInterfaceSchema,
  CatalogDataProductTierPriceInterfaceSchema,
  CatalogDataProductTypeInterfaceSchema,
  CatalogDataProductWebsiteLinkInterfaceSchema,
  CatalogDataSpecialPriceInterfaceSchema,
  CatalogDataTierPriceInterfaceSchema,
  CatalogInventoryDataStockItemCollectionInterfaceSchema,
  CatalogInventoryDataStockItemInterfaceSchema,
  CatalogInventoryDataStockStatusInterfaceSchema,
  CheckoutAgreementsDataAgreementInterfaceSchema,
  CheckoutDataPaymentDetailsInterfaceSchema,
  CheckoutDataShippingInformationInterfaceSchema,
  CheckoutDataTotalsInformationInterfaceSchema,
  CmsDataBlockInterfaceSchema,
  CmsDataBlockSearchResultsInterfaceSchema,
  CmsDataPageInterfaceSchema,
  CmsDataPageSearchResultsInterfaceSchema,
  CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
  CompanyCreditDataCreditLimitInterfaceSchema,
  CompanyCreditDataCreditLimitSearchResultsInterfaceSchema,
  CompanyCreditDataHistorySearchResultsInterfaceSchema,
  CompanyDataCompanyInterfaceSchema,
  CompanyDataCompanySearchResultsInterfaceSchema,
  CompanyDataHierarchyInterfaceSchema,
  CompanyDataRoleInterfaceSchema,
  CompanyDataRoleSearchResultsInterfaceSchema,
  CompanyDataTeamInterfaceSchema,
  CompanyDataTeamSearchResultsInterfaceSchema,
  ConfigurableProductDataOptionInterfaceSchema,
  CustomerDataAddressInterfaceSchema,
  CustomerDataAttributeMetadataInterfaceSchema,
  CustomerDataCustomerInterfaceSchema,
  CustomerDataCustomerSearchResultsInterfaceSchema,
  CustomerDataGroupInterfaceSchema,
  CustomerDataGroupSearchResultsInterfaceSchema,
  CustomerDataValidationResultsInterfaceSchema,
  DirectoryDataCountryInformationInterfaceSchema,
  DirectoryDataCurrencyInformationInterfaceSchema,
  DownloadableDataLinkInterfaceSchema,
  DownloadableDataSampleInterfaceSchema,
  EavDataAttributeGroupInterfaceSchema,
  EavDataAttributeGroupSearchResultsInterfaceSchema,
  EavDataAttributeOptionInterfaceSchema,
  EavDataAttributeSetInterfaceSchema,
  EavDataAttributeSetSearchResultsInterfaceSchema,
  FrameworkAttributeInterfaceSchema,
  FrameworkMetadataObjectInterfaceSchema,
  FrameworkSearchSearchResultInterfaceSchema,
  GiftCardAccountDataGiftCardAccountInterfaceSchema,
  GiftMessageDataMessageInterfaceSchema,
  GiftWrappingDataWrappingInterfaceSchema,
  GiftWrappingDataWrappingSearchResultsInterfaceSchema,
  NegotiableQuoteDataAttachmentContentInterfaceSchema,
  NegotiableQuoteDataCommentInterfaceSchema,
  QuoteDataAddressInterfaceSchema,
  QuoteDataCartInterfaceSchema,
  QuoteDataCartItemInterfaceSchema,
  QuoteDataCartSearchResultsInterfaceSchema,
  QuoteDataPaymentInterfaceSchema,
  QuoteDataPaymentMethodInterfaceSchema,
  QuoteDataShippingMethodInterfaceSchema,
  QuoteDataTotalsAdditionalDataInterfaceSchema,
  QuoteDataTotalsInterfaceSchema,
  RequisitionListDataRequisitionListInterfaceSchema,
  RmaDataCommentInterfaceSchema,
  RmaDataCommentSearchResultInterfaceSchema,
  RmaDataRmaInterfaceSchema,
  RmaDataRmaSearchResultInterfaceSchema,
  RmaDataTrackInterfaceSchema,
  RmaDataTrackSearchResultInterfaceSchema,
  SalesDataCreditmemoCommentCreationInterfaceSchema,
  SalesDataCreditmemoCommentInterfaceSchema,
  SalesDataCreditmemoCommentSearchResultInterfaceSchema,
  SalesDataCreditmemoCreationArgumentsInterfaceSchema,
  SalesDataCreditmemoInterfaceSchema,
  SalesDataCreditmemoItemCreationInterfaceSchema,
  SalesDataCreditmemoSearchResultInterfaceSchema,
  SalesDataInvoiceCommentCreationInterfaceSchema,
  SalesDataInvoiceCommentInterfaceSchema,
  SalesDataInvoiceCommentSearchResultInterfaceSchema,
  SalesDataInvoiceCreationArgumentsInterfaceSchema,
  SalesDataInvoiceInterfaceSchema,
  SalesDataInvoiceItemCreationInterfaceSchema,
  SalesDataInvoiceSearchResultInterfaceSchema,
  SalesDataOrderAddressInterfaceSchema,
  SalesDataOrderInterfaceSchema,
  SalesDataOrderItemInterfaceSchema,
  SalesDataOrderItemSearchResultInterfaceSchema,
  SalesDataOrderSearchResultInterfaceSchema,
  SalesDataOrderStatusHistoryInterfaceSchema,
  SalesDataOrderStatusHistorySearchResultInterfaceSchema,
  SalesDataShipmentCommentCreationInterfaceSchema,
  SalesDataShipmentCommentInterfaceSchema,
  SalesDataShipmentCommentSearchResultInterfaceSchema,
  SalesDataShipmentCreationArgumentsInterfaceSchema,
  SalesDataShipmentInterfaceSchema,
  SalesDataShipmentItemCreationInterfaceSchema,
  SalesDataShipmentPackageCreationInterfaceSchema,
  SalesDataShipmentSearchResultInterfaceSchema,
  SalesDataShipmentTrackCreationInterfaceSchema,
  SalesDataShipmentTrackInterfaceSchema,
  SalesDataTransactionInterfaceSchema,
  SalesDataTransactionSearchResultInterfaceSchema,
  SalesRuleDataCouponGenerationSpecInterfaceSchema,
  SalesRuleDataCouponInterfaceSchema,
  SalesRuleDataCouponMassDeleteResultInterfaceSchema,
  SalesRuleDataCouponSearchResultInterfaceSchema,
  SalesRuleDataRuleInterfaceSchema,
  SalesRuleDataRuleSearchResultInterfaceSchema,
  SharedCatalogDataSearchResultsInterfaceSchema,
  SharedCatalogDataSharedCatalogInterfaceSchema,
  StoreDataGroupInterfaceSchema,
  StoreDataStoreConfigInterfaceSchema,
  StoreDataStoreInterfaceSchema,
  StoreDataWebsiteInterfaceSchema,
  TaxDataTaxClassInterfaceSchema,
  TaxDataTaxClassSearchResultsInterfaceSchema,
  TaxDataTaxRateInterfaceSchema,
  TaxDataTaxRateSearchResultsInterfaceSchema,
  TaxDataTaxRuleInterfaceSchema,
  TaxDataTaxRuleSearchResultsInterfaceSchema,
  TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema,
  TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
} from '../components'

export const deleteV1AddressesAddressId = os
  .route({
    method: 'DELETE',
    path: '/V1/addresses/{addressId}',
    tags: ['addresses/{addressId}'],
    summary: 'addresses/{addressId}',
    description: 'Delete customer address by ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      addressId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AmazonBillingAddressAmazonOrderReferenceId = os
  .route({
    method: 'PUT',
    path: '/V1/amazon-billing-address/{amazonOrderReferenceId}',
    tags: ['amazon-billing-address/{amazonOrderReferenceId}'],
    summary: 'amazon-billing-address/{amazonOrderReferenceId}',
    successDescription: '200 Success.',
  })
  .input(v.object({ amazonOrderReferenceId: v.string(), addressConsentToken: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AmazonShippingAddressAmazonOrderReferenceId = os
  .route({
    method: 'PUT',
    path: '/V1/amazon-shipping-address/{amazonOrderReferenceId}',
    tags: ['amazon-shipping-address/{amazonOrderReferenceId}'],
    summary: 'amazon-shipping-address/{amazonOrderReferenceId}',
    successDescription: '200 Success.',
  })
  .input(v.object({ amazonOrderReferenceId: v.string(), addressConsentToken: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AmazonOrderRef = os
  .route({
    method: 'DELETE',
    path: '/V1/amazon/order-ref',
    tags: ['amazon/order-ref'],
    summary: 'amazon/order-ref',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AnalyticsLink = os
  .route({
    method: 'GET',
    path: '/V1/analytics/link',
    tags: ['analytics/link'],
    summary: 'analytics/link',
    successDescription: '200 Success.',
  })
  .output(AnalyticsDataLinkInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AttributeMetadataCustomer = os
  .route({
    method: 'GET',
    path: '/V1/attributeMetadata/customer',
    tags: ['attributeMetadata/customer'],
    summary: 'attributeMetadata/customer',
    description: 'Get all attribute metadata.',
    successDescription: '200 Success.',
  })
  .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AttributeMetadataCustomerAttributeAttributeCode = os
  .route({
    method: 'GET',
    path: '/V1/attributeMetadata/customer/attribute/{attributeCode}',
    tags: ['attributeMetadata/customer/attribute/{attributeCode}'],
    summary: 'attributeMetadata/customer/attribute/{attributeCode}',
    description: 'Retrieve attribute metadata.',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeCode: v.string() }))
  .output(CustomerDataAttributeMetadataInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AttributeMetadataCustomerCustom = os
  .route({
    method: 'GET',
    path: '/V1/attributeMetadata/customer/custom',
    tags: ['attributeMetadata/customer/custom'],
    summary: 'attributeMetadata/customer/custom',
    description: 'Get custom attributes metadata for the given data interface.',
    successDescription: '200 Success.',
  })
  .input(v.object({ dataInterfaceName: v.optional(v.string()) }))
  .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AttributeMetadataCustomerFormFormCode = os
  .route({
    method: 'GET',
    path: '/V1/attributeMetadata/customer/form/{formCode}',
    tags: ['attributeMetadata/customer/form/{formCode}'],
    summary: 'attributeMetadata/customer/form/{formCode}',
    description: 'Retrieve all attributes filtered by form code',
    successDescription: '200 Success.',
  })
  .input(v.object({ formCode: v.string() }))
  .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AttributeMetadataCustomerAddress = os
  .route({
    method: 'GET',
    path: '/V1/attributeMetadata/customerAddress',
    tags: ['attributeMetadata/customerAddress'],
    summary: 'attributeMetadata/customerAddress',
    description: 'Get all attribute metadata.',
    successDescription: '200 Success.',
  })
  .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AttributeMetadataCustomerAddressAttributeAttributeCode = os
  .route({
    method: 'GET',
    path: '/V1/attributeMetadata/customerAddress/attribute/{attributeCode}',
    tags: ['attributeMetadata/customerAddress/attribute/{attributeCode}'],
    summary: 'attributeMetadata/customerAddress/attribute/{attributeCode}',
    description: 'Retrieve attribute metadata.',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeCode: v.string() }))
  .output(CustomerDataAttributeMetadataInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AttributeMetadataCustomerAddressCustom = os
  .route({
    method: 'GET',
    path: '/V1/attributeMetadata/customerAddress/custom',
    tags: ['attributeMetadata/customerAddress/custom'],
    summary: 'attributeMetadata/customerAddress/custom',
    description: 'Get custom attributes metadata for the given data interface.',
    successDescription: '200 Success.',
  })
  .input(v.object({ dataInterfaceName: v.optional(v.string()) }))
  .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AttributeMetadataCustomerAddressFormFormCode = os
  .route({
    method: 'GET',
    path: '/V1/attributeMetadata/customerAddress/form/{formCode}',
    tags: ['attributeMetadata/customerAddress/form/{formCode}'],
    summary: 'attributeMetadata/customerAddress/form/{formCode}',
    description: 'Retrieve all attributes filtered by form code',
    successDescription: '200 Success.',
  })
  .input(v.object({ formCode: v.string() }))
  .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BulkBulkUuidDetailedStatus = os
  .route({
    method: 'GET',
    path: '/V1/bulk/{bulkUuid}/detailed-status',
    tags: ['bulk/{bulkUuid}/detailed-status'],
    summary: 'bulk/{bulkUuid}/detailed-status',
    description: 'Get Bulk summary data with list of operations items full data.',
    successDescription: '200 Success.',
  })
  .input(v.object({ bulkUuid: v.string() }))
  .output(AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BulkBulkUuidOperationStatusStatus = os
  .route({
    method: 'GET',
    path: '/V1/bulk/{bulkUuid}/operation-status/{status}',
    tags: ['bulk/{bulkUuid}/operation-status/{status}'],
    summary: 'bulk/{bulkUuid}/operation-status/{status}',
    description: 'Get operations count by bulk uuid and status.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      bulkUuid: v.string(),
      status: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BulkBulkUuidStatus = os
  .route({
    method: 'GET',
    path: '/V1/bulk/{bulkUuid}/status',
    tags: ['bulk/{bulkUuid}/status'],
    summary: 'bulk/{bulkUuid}/status',
    description: 'Get Bulk summary data with list of operations items short data.',
    successDescription: '200 Success.',
  })
  .input(v.object({ bulkUuid: v.string() }))
  .output(AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BundleProductsOptionsAdd = os
  .route({
    method: 'POST',
    path: '/V1/bundle-products/options/add',
    tags: ['bundle-products/options/add'],
    summary: 'bundle-products/options/add',
    description: 'Add new option for bundle product',
    successDescription: '200 Success.',
  })
  .input(v.object({ option: BundleDataOptionInterfaceSchema }))
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BundleProductsOptionsTypes = os
  .route({
    method: 'GET',
    path: '/V1/bundle-products/options/types',
    tags: ['bundle-products/options/types'],
    summary: 'bundle-products/options/types',
    description: 'Get all types for options for bundle products',
    successDescription: '200 Success.',
  })
  .output(v.array(BundleDataOptionTypeInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BundleProductsOptionsOptionId = os
  .route({
    method: 'PUT',
    path: '/V1/bundle-products/options/{optionId}',
    tags: ['bundle-products/options/{optionId}'],
    summary: 'bundle-products/options/{optionId}',
    description: 'Add new option for bundle product',
    successDescription: '200 Success.',
  })
  .input(v.object({ optionId: v.string(), option: BundleDataOptionInterfaceSchema }))
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BundleProductsProductSkuChildren = os
  .route({
    method: 'GET',
    path: '/V1/bundle-products/{productSku}/children',
    tags: ['bundle-products/{productSku}/children'],
    summary: 'bundle-products/{productSku}/children',
    description: 'Get all children for Bundle product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      productSku: v.string(),
      optionId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(BundleDataLinkInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BundleProductsSkuLinksId = os
  .route({
    method: 'PUT',
    path: '/V1/bundle-products/{sku}/links/{id}',
    tags: ['bundle-products/{sku}/links/{id}'],
    summary: 'bundle-products/{sku}/links/{id}',
    successDescription: '200 Success.',
  })
  .input(
    v.object({ sku: v.string(), id: v.string(), linkedProduct: BundleDataLinkInterfaceSchema }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BundleProductsSkuLinksOptionId = os
  .route({
    method: 'POST',
    path: '/V1/bundle-products/{sku}/links/{optionId}',
    tags: ['bundle-products/{sku}/links/{optionId}'],
    summary: 'bundle-products/{sku}/links/{optionId}',
    description: 'Add child product to specified Bundle option by product sku',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      optionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      linkedProduct: BundleDataLinkInterfaceSchema,
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BundleProductsSkuOptionsAll = os
  .route({
    method: 'GET',
    path: '/V1/bundle-products/{sku}/options/all',
    tags: ['bundle-products/{sku}/options/all'],
    summary: 'bundle-products/{sku}/options/all',
    description: 'Get all options for bundle product',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string() }))
  .output(v.array(BundleDataOptionInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BundleProductsSkuOptionsOptionId = os
  .route({
    method: 'GET',
    path: '/V1/bundle-products/{sku}/options/{optionId}',
    tags: ['bundle-products/{sku}/options/{optionId}'],
    summary: 'bundle-products/{sku}/options/{optionId}',
    description: 'Get option for bundle product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      optionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(BundleDataOptionInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BundleProductsSkuOptionsOptionId = os
  .route({
    method: 'DELETE',
    path: '/V1/bundle-products/{sku}/options/{optionId}',
    tags: ['bundle-products/{sku}/options/{optionId}'],
    summary: 'bundle-products/{sku}/options/{optionId}',
    description: 'Remove bundle option',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      optionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSku = os
  .route({
    method: 'DELETE',
    path: '/V1/bundle-products/{sku}/options/{optionId}/children/{childSku}',
    tags: ['bundle-products/{sku}/options/{optionId}/children/{childSku}'],
    summary: 'bundle-products/{sku}/options/{optionId}/children/{childSku}',
    description: 'Remove product from Bundle product option',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      optionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      childSku: v.string(),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Carts = os
  .route({
    method: 'POST',
    path: '/V1/carts/',
    tags: ['carts/'],
    summary: 'carts/',
    description: 'Creates an empty cart and quote for a guest.',
    successDescription: '200 Success.',
  })
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Cart ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCode = os
  .route({
    method: 'GET',
    path: '/V1/carts/guest-carts/{cartId}/checkGiftCard/{giftCardCode}',
    tags: ['carts/guest-carts/{cartId}/checkGiftCard/{giftCardCode}'],
    summary: 'carts/guest-carts/{cartId}/checkGiftCard/{giftCardCode}',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), giftCardCode: v.string() }))
  .output(v.number())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsGuestCartsCartIdGiftCards = os
  .route({
    method: 'POST',
    path: '/V1/carts/guest-carts/{cartId}/giftCards',
    tags: ['carts/guest-carts/{cartId}/giftCards'],
    summary: 'carts/guest-carts/{cartId}/giftCards',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCode = os
  .route({
    method: 'DELETE',
    path: '/V1/carts/guest-carts/{cartId}/giftCards/{giftCardCode}',
    tags: ['carts/guest-carts/{cartId}/giftCards/{giftCardCode}'],
    summary: 'carts/guest-carts/{cartId}/giftCards/{giftCardCode}',
    description: 'Remove GiftCard Account entity',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), giftCardCode: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsLicence = os
  .route({
    method: 'GET',
    path: '/V1/carts/licence',
    tags: ['carts/licence'],
    summary: 'carts/licence',
    description: 'Lists active checkout agreements.',
    successDescription: '200 Success.',
  })
  .output(v.array(CheckoutAgreementsDataAgreementInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMine = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine',
    tags: ['carts/mine'],
    summary: 'carts/mine',
    description: 'Returns information for the cart for a specified customer.',
    successDescription: '200 Success.',
  })
  .output(QuoteDataCartInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMine = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine',
    tags: ['carts/mine'],
    summary: 'carts/mine',
    description:
      'Creates an empty cart and quote for a specified customer if customer does not have a cart yet.',
    successDescription: '200 Success.',
  })
  .output(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsMine = os
  .route({
    method: 'PUT',
    path: '/V1/carts/mine',
    tags: ['carts/mine'],
    summary: 'carts/mine',
    description: 'Save quote',
  })
  .input(v.object({ quote: QuoteDataCartInterfaceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineBalanceApply = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/balance/apply',
    tags: ['carts/mine/balance/apply'],
    summary: 'carts/mine/balance/apply',
    description: 'Apply store credit.',
    successDescription: '200 Success.',
  })
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineBalanceUnapply = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/balance/unapply',
    tags: ['carts/mine/balance/unapply'],
    summary: 'carts/mine/balance/unapply',
    description: 'Unapply store credit.',
    successDescription: '200 Success.',
  })
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMineBillingAddress = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/billing-address',
    tags: ['carts/mine/billing-address'],
    summary: 'carts/mine/billing-address',
    description: 'Returns the billing address for a specified quote.',
    successDescription: '200 Success.',
  })
  .output(QuoteDataAddressInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineBillingAddress = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/billing-address',
    tags: ['carts/mine/billing-address'],
    summary: 'carts/mine/billing-address',
    description: 'Assigns a specified billing address to a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({ address: QuoteDataAddressInterfaceSchema, useForShipping: v.optional(v.boolean()) }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMineCheckGiftCardGiftCardCode = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/checkGiftCard/{giftCardCode}',
    tags: ['carts/mine/checkGiftCard/{giftCardCode}'],
    summary: 'carts/mine/checkGiftCard/{giftCardCode}',
    successDescription: '200 Success.',
  })
  .input(v.object({ giftCardCode: v.string() }))
  .output(v.number())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineCheckoutFields = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/checkout-fields',
    tags: ['carts/mine/checkout-fields'],
    summary: 'carts/mine/checkout-fields',
    successStatus: 201,
  })
  .input(v.object({ serviceSelection: v.array(FrameworkAttributeInterfaceSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsMineCollectTotals = os
  .route({
    method: 'PUT',
    path: '/V1/carts/mine/collect-totals',
    tags: ['carts/mine/collect-totals'],
    summary: 'carts/mine/collect-totals',
    description: 'Set shipping/billing methods and additional data for cart and collect totals.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      additionalData: v.optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
      shippingCarrierCode: v.optional(v.pipe(v.string(), v.description('The carrier code.'))),
      shippingMethodCode: v.optional(
        v.pipe(v.string(), v.description('The shipping method code.')),
      ),
    }),
  )
  .output(QuoteDataTotalsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsMineCollectionPointSearchRequest = os
  .route({
    method: 'PUT',
    path: '/V1/carts/mine/collection-point/search-request',
    tags: ['carts/mine/collection-point/search-request'],
    summary: 'carts/mine/collection-point/search-request',
    successDescription: '200 Success.',
  })
  .input(v.object({ countryId: v.string(), postcode: v.string() }))
  .output(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CartsMineCollectionPointSearchRequest = os
  .route({
    method: 'DELETE',
    path: '/V1/carts/mine/collection-point/search-request',
    tags: ['carts/mine/collection-point/search-request'],
    summary: 'carts/mine/collection-point/search-request',
    successDescription: '200 Success.',
  })
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMineCollectionPointSearchResult = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/collection-point/search-result',
    tags: ['carts/mine/collection-point/search-result'],
    summary: 'carts/mine/collection-point/search-result',
    successDescription: '200 Success.',
  })
  .output(v.array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineCollectionPointSelect = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/collection-point/select',
    tags: ['carts/mine/collection-point/select'],
    summary: 'carts/mine/collection-point/select',
    successDescription: '200 Success.',
  })
  .input(v.object({ entityId: v.pipe(v.number(), v.integer()) }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMineCoupons = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/coupons',
    tags: ['carts/mine/coupons'],
    summary: 'carts/mine/coupons',
    description: 'Returns information for a coupon in a specified cart.',
    successDescription: '200 Success.',
  })
  .output(v.pipe(v.string(), v.description('The coupon code data.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CartsMineCoupons = os
  .route({
    method: 'DELETE',
    path: '/V1/carts/mine/coupons',
    tags: ['carts/mine/coupons'],
    summary: 'carts/mine/coupons',
    description: 'Deletes a coupon from a specified cart.',
    successDescription: '200 Success.',
  })
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsMineCouponsCouponCode = os
  .route({
    method: 'PUT',
    path: '/V1/carts/mine/coupons/{couponCode}',
    tags: ['carts/mine/coupons/{couponCode}'],
    summary: 'carts/mine/coupons/{couponCode}',
    description: 'Adds a coupon by code to a specified cart.',
    successDescription: '200 Success.',
  })
  .input(v.object({ couponCode: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineDeliveryOption = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/delivery-option',
    tags: ['carts/mine/delivery-option'],
    summary: 'carts/mine/delivery-option',
    description: 'Handle selected delivery option.',
    successStatus: 201,
  })
  .input(v.object({ selectedOption: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineEstimateShippingMethods = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/estimate-shipping-methods',
    tags: ['carts/mine/estimate-shipping-methods'],
    summary: 'carts/mine/estimate-shipping-methods',
    description: 'Estimate shipping by address and return list of available shipping methods',
    successDescription: '200 Success.',
  })
  .input(v.object({ address: QuoteDataAddressInterfaceSchema }))
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineEstimateShippingMethodsByAddressId = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/estimate-shipping-methods-by-address-id',
    tags: ['carts/mine/estimate-shipping-methods-by-address-id'],
    summary: 'carts/mine/estimate-shipping-methods-by-address-id',
    description: 'Estimate shipping',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      addressId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The estimate address id')),
    }),
  )
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMineGiftMessage = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/gift-message',
    tags: ['carts/mine/gift-message'],
    summary: 'carts/mine/gift-message',
    description: 'Return the gift message for a specified order.',
    successDescription: '200 Success.',
  })
  .output(GiftMessageDataMessageInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineGiftMessage = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/gift-message',
    tags: ['carts/mine/gift-message'],
    summary: 'carts/mine/gift-message',
    description: 'Set the gift message for an entire order.',
    successDescription: '200 Success.',
  })
  .input(v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMineGiftMessageItemId = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/gift-message/{itemId}',
    tags: ['carts/mine/gift-message/{itemId}'],
    summary: 'carts/mine/gift-message/{itemId}',
    description: 'Return the gift message for a specified item in a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(GiftMessageDataMessageInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineGiftMessageItemId = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/gift-message/{itemId}',
    tags: ['carts/mine/gift-message/{itemId}'],
    summary: 'carts/mine/gift-message/{itemId}',
    description: 'Set the gift message for a specified item in a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      giftMessage: GiftMessageDataMessageInterfaceSchema,
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineGiftCards = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/giftCards',
    tags: ['carts/mine/giftCards'],
    summary: 'carts/mine/giftCards',
    successDescription: '200 Success.',
  })
  .input(v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CartsMineGiftCardsGiftCardCode = os
  .route({
    method: 'DELETE',
    path: '/V1/carts/mine/giftCards/{giftCardCode}',
    tags: ['carts/mine/giftCards/{giftCardCode}'],
    summary: 'carts/mine/giftCards/{giftCardCode}',
    description: 'Remove GiftCard Account entity',
    successDescription: '200 Success.',
  })
  .input(v.object({ giftCardCode: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMineItems = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/items',
    tags: ['carts/mine/items'],
    summary: 'carts/mine/items',
    description: 'Lists items that are assigned to a specified cart.',
    successDescription: '200 Success.',
  })
  .output(v.pipe(v.array(QuoteDataCartItemInterfaceSchema), v.description('Array of items.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineItems = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/items',
    tags: ['carts/mine/items'],
    summary: 'carts/mine/items',
    description: 'Add/update the specified cart item.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartItem: QuoteDataCartItemInterfaceSchema }))
  .output(QuoteDataCartItemInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsMineItemsItemId = os
  .route({
    method: 'PUT',
    path: '/V1/carts/mine/items/{itemId}',
    tags: ['carts/mine/items/{itemId}'],
    summary: 'carts/mine/items/{itemId}',
    description: 'Add/update the specified cart item.',
    successDescription: '200 Success.',
  })
  .input(v.object({ itemId: v.string(), cartItem: QuoteDataCartItemInterfaceSchema }))
  .output(QuoteDataCartItemInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CartsMineItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/V1/carts/mine/items/{itemId}',
    tags: ['carts/mine/items/{itemId}'],
    summary: 'carts/mine/items/{itemId}',
    description: 'Removes the specified item from the specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsMineOrder = os
  .route({
    method: 'PUT',
    path: '/V1/carts/mine/order',
    tags: ['carts/mine/order'],
    summary: 'carts/mine/order',
    description: 'Places an order for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema })))
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMinePaymentInformation = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/payment-information',
    tags: ['carts/mine/payment-information'],
    summary: 'carts/mine/payment-information',
    description: 'Get payment information',
    successDescription: '200 Success.',
  })
  .output(CheckoutDataPaymentDetailsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMinePaymentInformation = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/payment-information',
    tags: ['carts/mine/payment-information'],
    summary: 'carts/mine/payment-information',
    description: 'Set payment information and place order for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMinePaymentMethods = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/payment-methods',
    tags: ['carts/mine/payment-methods'],
    summary: 'carts/mine/payment-methods',
    description:
      'Lists available payment methods for a specified shopping cart. This call returns an array of objects, but detailed information about each object’s attributes might not be included.  See https://devdocs.magento.com/codelinks/attributes.html#PaymentMethodManagementInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .output(
    v.pipe(
      v.array(QuoteDataPaymentMethodInterfaceSchema),
      v.description('Array of payment methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMineSelectedPaymentMethod = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/selected-payment-method',
    tags: ['carts/mine/selected-payment-method'],
    summary: 'carts/mine/selected-payment-method',
    description: 'Returns the payment method for a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .output(QuoteDataPaymentInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsMineSelectedPaymentMethod = os
  .route({
    method: 'PUT',
    path: '/V1/carts/mine/selected-payment-method',
    tags: ['carts/mine/selected-payment-method'],
    summary: 'carts/mine/selected-payment-method',
    description: 'Adds a specified payment method to a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(v.object({ method: QuoteDataPaymentInterfaceSchema }))
  .output(v.pipe(v.string(), v.description('redirect url or error message.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineSetPaymentInformation = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/set-payment-information',
    tags: ['carts/mine/set-payment-information'],
    summary: 'carts/mine/set-payment-information',
    description: 'Set payment information for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineShippingInformation = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/shipping-information',
    tags: ['carts/mine/shipping-information'],
    summary: 'carts/mine/shipping-information',
    successDescription: '200 Success.',
  })
  .input(v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }))
  .output(CheckoutDataPaymentDetailsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMineShippingMethods = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/shipping-methods',
    tags: ['carts/mine/shipping-methods'],
    summary: 'carts/mine/shipping-methods',
    description: 'Lists applicable shipping methods for a specified quote.',
    successDescription: '200 Success.',
  })
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsMineTotals = os
  .route({
    method: 'GET',
    path: '/V1/carts/mine/totals',
    tags: ['carts/mine/totals'],
    summary: 'carts/mine/totals',
    description: 'Returns quote totals data for a specified cart.',
    successDescription: '200 Success.',
  })
  .output(QuoteDataTotalsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsMineTotalsInformation = os
  .route({
    method: 'POST',
    path: '/V1/carts/mine/totals-information',
    tags: ['carts/mine/totals-information'],
    summary: 'carts/mine/totals-information',
    description: 'Calculate quote totals based on address and shipping method.',
    successDescription: '200 Success.',
  })
  .input(v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }))
  .output(QuoteDataTotalsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsSearch = os
  .route({
    method: 'GET',
    path: '/V1/carts/search',
    tags: ['carts/search'],
    summary: 'carts/search',
    description:
      'Enables administrative users to list carts that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included.  See https://devdocs.magento.com/codelinks/attributes.html#CartRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(QuoteDataCartSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsCartId = os
  .route({
    method: 'GET',
    path: '/V1/carts/{cartId}',
    tags: ['carts/{cartId}'],
    summary: 'carts/{cartId}',
    description: 'Enables an administrative user to return information for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(QuoteDataCartInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsCartId = os
  .route({
    method: 'PUT',
    path: '/V1/carts/{cartId}',
    tags: ['carts/{cartId}'],
    summary: 'carts/{cartId}',
    description: 'Assigns a specified customer to a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
      storeId: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsCartIdBillingAddress = os
  .route({
    method: 'GET',
    path: '/V1/carts/{cartId}/billing-address',
    tags: ['carts/{cartId}/billing-address'],
    summary: 'carts/{cartId}/billing-address',
    description: 'Returns the billing address for a specified quote.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(QuoteDataAddressInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsCartIdBillingAddress = os
  .route({
    method: 'POST',
    path: '/V1/carts/{cartId}/billing-address',
    tags: ['carts/{cartId}/billing-address'],
    summary: 'carts/{cartId}/billing-address',
    description: 'Assigns a specified billing address to a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      address: QuoteDataAddressInterfaceSchema,
      useForShipping: v.optional(v.boolean()),
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsCartIdCoupons = os
  .route({
    method: 'GET',
    path: '/V1/carts/{cartId}/coupons',
    tags: ['carts/{cartId}/coupons'],
    summary: 'carts/{cartId}/coupons',
    description: 'Returns information for a coupon in a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('The coupon code data.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CartsCartIdCoupons = os
  .route({
    method: 'DELETE',
    path: '/V1/carts/{cartId}/coupons',
    tags: ['carts/{cartId}/coupons'],
    summary: 'carts/{cartId}/coupons',
    description: 'Deletes a coupon from a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsCartIdCouponsCouponCode = os
  .route({
    method: 'PUT',
    path: '/V1/carts/{cartId}/coupons/{couponCode}',
    tags: ['carts/{cartId}/coupons/{couponCode}'],
    summary: 'carts/{cartId}/coupons/{couponCode}',
    description: 'Adds a coupon by code to a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      couponCode: v.string(),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsCartIdEstimateShippingMethods = os
  .route({
    method: 'POST',
    path: '/V1/carts/{cartId}/estimate-shipping-methods',
    tags: ['carts/{cartId}/estimate-shipping-methods'],
    summary: 'carts/{cartId}/estimate-shipping-methods',
    description: 'Estimate shipping by address and return list of available shipping methods',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), address: QuoteDataAddressInterfaceSchema }))
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsCartIdEstimateShippingMethodsByAddressId = os
  .route({
    method: 'POST',
    path: '/V1/carts/{cartId}/estimate-shipping-methods-by-address-id',
    tags: ['carts/{cartId}/estimate-shipping-methods-by-address-id'],
    summary: 'carts/{cartId}/estimate-shipping-methods-by-address-id',
    description: 'Estimate shipping',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      addressId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The estimate address id')),
    }),
  )
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsCartIdGiftMessage = os
  .route({
    method: 'GET',
    path: '/V1/carts/{cartId}/gift-message',
    tags: ['carts/{cartId}/gift-message'],
    summary: 'carts/{cartId}/gift-message',
    description: 'Return the gift message for a specified order.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(GiftMessageDataMessageInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsCartIdGiftMessage = os
  .route({
    method: 'POST',
    path: '/V1/carts/{cartId}/gift-message',
    tags: ['carts/{cartId}/gift-message'],
    summary: 'carts/{cartId}/gift-message',
    description: 'Set the gift message for an entire order.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      giftMessage: GiftMessageDataMessageInterfaceSchema,
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsCartIdGiftMessageItemId = os
  .route({
    method: 'GET',
    path: '/V1/carts/{cartId}/gift-message/{itemId}',
    tags: ['carts/{cartId}/gift-message/{itemId}'],
    summary: 'carts/{cartId}/gift-message/{itemId}',
    description: 'Return the gift message for a specified item in a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(GiftMessageDataMessageInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsCartIdGiftMessageItemId = os
  .route({
    method: 'POST',
    path: '/V1/carts/{cartId}/gift-message/{itemId}',
    tags: ['carts/{cartId}/gift-message/{itemId}'],
    summary: 'carts/{cartId}/gift-message/{itemId}',
    description: 'Set the gift message for a specified item in a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      giftMessage: GiftMessageDataMessageInterfaceSchema,
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsCartIdGiftCards = os
  .route({
    method: 'PUT',
    path: '/V1/carts/{cartId}/giftCards',
    tags: ['carts/{cartId}/giftCards'],
    summary: 'carts/{cartId}/giftCards',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CartsCartIdGiftCardsGiftCardCode = os
  .route({
    method: 'DELETE',
    path: '/V1/carts/{cartId}/giftCards/{giftCardCode}',
    tags: ['carts/{cartId}/giftCards/{giftCardCode}'],
    summary: 'carts/{cartId}/giftCards/{giftCardCode}',
    description: 'Remove GiftCard Account entity',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      giftCardCode: v.string(),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsCartIdItems = os
  .route({
    method: 'GET',
    path: '/V1/carts/{cartId}/items',
    tags: ['carts/{cartId}/items'],
    summary: 'carts/{cartId}/items',
    description: 'Lists items that are assigned to a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.array(QuoteDataCartItemInterfaceSchema), v.description('Array of items.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsCartIdItemsItemId = os
  .route({
    method: 'PUT',
    path: '/V1/carts/{cartId}/items/{itemId}',
    tags: ['carts/{cartId}/items/{itemId}'],
    summary: 'carts/{cartId}/items/{itemId}',
    description: 'Add/update the specified cart item.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      itemId: v.string(),
      cartItem: QuoteDataCartItemInterfaceSchema,
    }),
  )
  .output(QuoteDataCartItemInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CartsCartIdItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/V1/carts/{cartId}/items/{itemId}',
    tags: ['carts/{cartId}/items/{itemId}'],
    summary: 'carts/{cartId}/items/{itemId}',
    description: 'Removes the specified item from the specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsCartIdOrder = os
  .route({
    method: 'PUT',
    path: '/V1/carts/{cartId}/order',
    tags: ['carts/{cartId}/order'],
    summary: 'carts/{cartId}/order',
    description: 'Places an order for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      paymentMethod: v.optional(QuoteDataPaymentInterfaceSchema),
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsCartIdPaymentMethods = os
  .route({
    method: 'GET',
    path: '/V1/carts/{cartId}/payment-methods',
    tags: ['carts/{cartId}/payment-methods'],
    summary: 'carts/{cartId}/payment-methods',
    description:
      'Lists available payment methods for a specified shopping cart. This call returns an array of objects, but detailed information about each object’s attributes might not be included.  See https://devdocs.magento.com/codelinks/attributes.html#PaymentMethodManagementInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.pipe(
      v.array(QuoteDataPaymentMethodInterfaceSchema),
      v.description('Array of payment methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsCartIdSelectedPaymentMethod = os
  .route({
    method: 'GET',
    path: '/V1/carts/{cartId}/selected-payment-method',
    tags: ['carts/{cartId}/selected-payment-method'],
    summary: 'carts/{cartId}/selected-payment-method',
    description: 'Returns the payment method for a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(QuoteDataPaymentInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CartsCartIdSelectedPaymentMethod = os
  .route({
    method: 'PUT',
    path: '/V1/carts/{cartId}/selected-payment-method',
    tags: ['carts/{cartId}/selected-payment-method'],
    summary: 'carts/{cartId}/selected-payment-method',
    description: 'Adds a specified payment method to a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      method: QuoteDataPaymentInterfaceSchema,
    }),
  )
  .output(v.pipe(v.string(), v.description('redirect url or error message.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsCartIdShippingInformation = os
  .route({
    method: 'POST',
    path: '/V1/carts/{cartId}/shipping-information',
    tags: ['carts/{cartId}/shipping-information'],
    summary: 'carts/{cartId}/shipping-information',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      addressInformation: CheckoutDataShippingInformationInterfaceSchema,
    }),
  )
  .output(CheckoutDataPaymentDetailsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsCartIdShippingMethods = os
  .route({
    method: 'GET',
    path: '/V1/carts/{cartId}/shipping-methods',
    tags: ['carts/{cartId}/shipping-methods'],
    summary: 'carts/{cartId}/shipping-methods',
    description: 'Lists applicable shipping methods for a specified quote.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsCartIdTotals = os
  .route({
    method: 'GET',
    path: '/V1/carts/{cartId}/totals',
    tags: ['carts/{cartId}/totals'],
    summary: 'carts/{cartId}/totals',
    description: 'Returns quote totals data for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(QuoteDataTotalsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsCartIdTotalsInformation = os
  .route({
    method: 'POST',
    path: '/V1/carts/{cartId}/totals-information',
    tags: ['carts/{cartId}/totals-information'],
    summary: 'carts/{cartId}/totals-information',
    description: 'Calculate quote totals based on address and shipping method.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
    }),
  )
  .output(QuoteDataTotalsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CartsQuoteIdGiftCards = os
  .route({
    method: 'GET',
    path: '/V1/carts/{quoteId}/giftCards',
    tags: ['carts/{quoteId}/giftCards'],
    summary: 'carts/{quoteId}/giftCards',
    description: 'Return GiftCard Account cards',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      quoteId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(GiftCardAccountDataGiftCardAccountInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CartsQuoteIdItems = os
  .route({
    method: 'POST',
    path: '/V1/carts/{quoteId}/items',
    tags: ['carts/{quoteId}/items'],
    summary: 'carts/{quoteId}/items',
    description: 'Add/update the specified cart item.',
    successDescription: '200 Success.',
  })
  .input(v.object({ quoteId: v.string(), cartItem: QuoteDataCartItemInterfaceSchema }))
  .output(QuoteDataCartItemInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Categories = os
  .route({
    method: 'GET',
    path: '/V1/categories',
    tags: ['categories'],
    summary: 'categories',
    description: 'Retrieve list of categories',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      rootCategoryId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      depth: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CatalogDataCategoryTreeInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Categories = os
  .route({
    method: 'POST',
    path: '/V1/categories',
    tags: ['categories'],
    summary: 'categories',
    description: 'Create category service',
    successDescription: '200 Success.',
  })
  .input(v.object({ category: CatalogDataCategoryInterfaceSchema }))
  .output(CatalogDataCategoryInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CategoriesAttributes = os
  .route({
    method: 'GET',
    path: '/V1/categories/attributes',
    tags: ['categories/attributes'],
    summary: 'categories/attributes',
    description: 'Retrieve all attributes for entity type',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CatalogDataCategoryAttributeSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CategoriesAttributesAttributeCode = os
  .route({
    method: 'GET',
    path: '/V1/categories/attributes/{attributeCode}',
    tags: ['categories/attributes/{attributeCode}'],
    summary: 'categories/attributes/{attributeCode}',
    description: 'Retrieve specific attribute',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeCode: v.string() }))
  .output(CatalogDataCategoryAttributeInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CategoriesAttributesAttributeCodeOptions = os
  .route({
    method: 'GET',
    path: '/V1/categories/attributes/{attributeCode}/options',
    tags: ['categories/attributes/{attributeCode}/options'],
    summary: 'categories/attributes/{attributeCode}/options',
    description: 'Retrieve list of attribute options',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeCode: v.string() }))
  .output(v.array(EavDataAttributeOptionInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CategoriesList = os
  .route({
    method: 'GET',
    path: '/V1/categories/list',
    tags: ['categories/list'],
    summary: 'categories/list',
    description: 'Get category list',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CatalogDataCategorySearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CategoriesCategoryId = os
  .route({
    method: 'GET',
    path: '/V1/categories/{categoryId}',
    tags: ['categories/{categoryId}'],
    summary: 'categories/{categoryId}',
    description: 'Get info about category by category id',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      storeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CatalogDataCategoryInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CategoriesCategoryId = os
  .route({
    method: 'DELETE',
    path: '/V1/categories/{categoryId}',
    tags: ['categories/{categoryId}'],
    summary: 'categories/{categoryId}',
    description: 'Delete category by identifier',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('Will returned True if deleted')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CategoriesCategoryIdMove = os
  .route({
    method: 'PUT',
    path: '/V1/categories/{categoryId}/move',
    tags: ['categories/{categoryId}/move'],
    summary: 'categories/{categoryId}/move',
    description: 'Move category',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      afterId: v.optional(v.pipe(v.number(), v.integer())),
      parentId: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CategoriesCategoryIdProducts = os
  .route({
    method: 'GET',
    path: '/V1/categories/{categoryId}/products',
    tags: ['categories/{categoryId}/products'],
    summary: 'categories/{categoryId}/products',
    description: 'Get products assigned to category',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(CatalogDataCategoryProductLinkInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CategoriesCategoryIdProducts = os
  .route({
    method: 'POST',
    path: '/V1/categories/{categoryId}/products',
    tags: ['categories/{categoryId}/products'],
    summary: 'categories/{categoryId}/products',
    description: 'Assign a product to the required category',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      categoryId: v.string(),
      productLink: CatalogDataCategoryProductLinkInterfaceSchema,
    }),
  )
  .output(v.pipe(v.boolean(), v.description('will returned True if assigned')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CategoriesCategoryIdProducts = os
  .route({
    method: 'PUT',
    path: '/V1/categories/{categoryId}/products',
    tags: ['categories/{categoryId}/products'],
    summary: 'categories/{categoryId}/products',
    description: 'Assign a product to the required category',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      categoryId: v.string(),
      productLink: CatalogDataCategoryProductLinkInterfaceSchema,
    }),
  )
  .output(v.pipe(v.boolean(), v.description('will returned True if assigned')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CategoriesCategoryIdProductsSku = os
  .route({
    method: 'DELETE',
    path: '/V1/categories/{categoryId}/products/{sku}',
    tags: ['categories/{categoryId}/products/{sku}'],
    summary: 'categories/{categoryId}/products/{sku}',
    description: 'Remove the product assignment from the category by category id and sku',
    successDescription: '200 Success.',
  })
  .input(v.object({ categoryId: v.string(), sku: v.string() }))
  .output(v.pipe(v.boolean(), v.description('will returned True if products successfully deleted')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CategoriesId = os
  .route({
    method: 'PUT',
    path: '/V1/categories/{id}',
    tags: ['categories/{id}'],
    summary: 'categories/{id}',
    description: 'Create category service',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), category: CatalogDataCategoryInterfaceSchema }))
  .output(CatalogDataCategoryInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CmsBlock = os
  .route({
    method: 'POST',
    path: '/V1/cmsBlock',
    tags: ['cmsBlock'],
    summary: 'cmsBlock',
    description: 'Save block.',
    successDescription: '200 Success.',
  })
  .input(v.object({ block: CmsDataBlockInterfaceSchema }))
  .output(CmsDataBlockInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CmsBlockSearch = os
  .route({
    method: 'GET',
    path: '/V1/cmsBlock/search',
    tags: ['cmsBlock/search'],
    summary: 'cmsBlock/search',
    description: 'Retrieve blocks matching the specified criteria.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CmsDataBlockSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CmsBlockBlockId = os
  .route({
    method: 'GET',
    path: '/V1/cmsBlock/{blockId}',
    tags: ['cmsBlock/{blockId}'],
    summary: 'cmsBlock/{blockId}',
    description: 'Retrieve block.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      blockId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CmsDataBlockInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CmsBlockBlockId = os
  .route({
    method: 'DELETE',
    path: '/V1/cmsBlock/{blockId}',
    tags: ['cmsBlock/{blockId}'],
    summary: 'cmsBlock/{blockId}',
    description: 'Delete block by ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      blockId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CmsBlockId = os
  .route({
    method: 'PUT',
    path: '/V1/cmsBlock/{id}',
    tags: ['cmsBlock/{id}'],
    summary: 'cmsBlock/{id}',
    description: 'Save block.',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), block: CmsDataBlockInterfaceSchema }))
  .output(CmsDataBlockInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CmsPage = os
  .route({
    method: 'POST',
    path: '/V1/cmsPage',
    tags: ['cmsPage'],
    summary: 'cmsPage',
    description: 'Save page.',
    successDescription: '200 Success.',
  })
  .input(v.object({ page: CmsDataPageInterfaceSchema }))
  .output(CmsDataPageInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CmsPageSearch = os
  .route({
    method: 'GET',
    path: '/V1/cmsPage/search',
    tags: ['cmsPage/search'],
    summary: 'cmsPage/search',
    description: 'Retrieve pages matching the specified criteria.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CmsDataPageSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CmsPageId = os
  .route({
    method: 'PUT',
    path: '/V1/cmsPage/{id}',
    tags: ['cmsPage/{id}'],
    summary: 'cmsPage/{id}',
    description: 'Save page.',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), page: CmsDataPageInterfaceSchema }))
  .output(CmsDataPageInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CmsPagePageId = os
  .route({
    method: 'GET',
    path: '/V1/cmsPage/{pageId}',
    tags: ['cmsPage/{pageId}'],
    summary: 'cmsPage/{pageId}',
    description: 'Retrieve page.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      pageId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CmsDataPageInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CmsPagePageId = os
  .route({
    method: 'DELETE',
    path: '/V1/cmsPage/{pageId}',
    tags: ['cmsPage/{pageId}'],
    summary: 'cmsPage/{pageId}',
    description: 'Delete page by ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      pageId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Company = os
  .route({
    method: 'GET',
    path: '/V1/company/',
    tags: ['company/'],
    summary: 'company/',
    description:
      'Returns the list of companies. The list is an array of objects, and detailed information about item attributes might not be included.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CompanyDataCompanySearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Company = os
  .route({
    method: 'POST',
    path: '/V1/company/',
    tags: ['company/'],
    summary: 'company/',
    description: 'Create or update a company account.',
    successDescription: '200 Success.',
  })
  .input(v.object({ company: CompanyDataCompanyInterfaceSchema }))
  .output(CompanyDataCompanyInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CompanyAssignRoles = os
  .route({
    method: 'PUT',
    path: '/V1/company/assignRoles',
    tags: ['company/assignRoles'],
    summary: 'company/assignRoles',
    description: 'Change a role for a company user.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      roles: v.array(CompanyDataRoleInterfaceSchema),
      userId: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanyRole = os
  .route({
    method: 'GET',
    path: '/V1/company/role/',
    tags: ['company/role/'],
    summary: 'company/role/',
    description: 'Returns the list of roles and permissions for a specified company.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CompanyDataRoleSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CompanyRole = os
  .route({
    method: 'POST',
    path: '/V1/company/role/',
    tags: ['company/role/'],
    summary: 'company/role/',
    description: 'Create or update a role for a selected company.',
    successDescription: '200 Success.',
  })
  .input(v.object({ role: CompanyDataRoleInterfaceSchema }))
  .output(CompanyDataRoleInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CompanyRoleId = os
  .route({
    method: 'PUT',
    path: '/V1/company/role/{id}',
    tags: ['company/role/{id}'],
    summary: 'company/role/{id}',
    description: 'Create or update a role for a selected company.',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), role: CompanyDataRoleInterfaceSchema }))
  .output(CompanyDataRoleInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanyRoleRoleId = os
  .route({
    method: 'GET',
    path: '/V1/company/role/{roleId}',
    tags: ['company/role/{roleId}'],
    summary: 'company/role/{roleId}',
    description: 'Returns the list of permissions for a specified role.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      roleId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CompanyDataRoleInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CompanyRoleRoleId = os
  .route({
    method: 'DELETE',
    path: '/V1/company/role/{roleId}',
    tags: ['company/role/{roleId}'],
    summary: 'company/role/{roleId}',
    description: 'Delete a role.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      roleId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanyRoleRoleIdUsers = os
  .route({
    method: 'GET',
    path: '/V1/company/role/{roleId}/users',
    tags: ['company/role/{roleId}/users'],
    summary: 'company/role/{roleId}/users',
    description: 'View the list of company users assigned to a specified role.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      roleId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(CustomerDataCustomerInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanyCompanyId = os
  .route({
    method: 'GET',
    path: '/V1/company/{companyId}',
    tags: ['company/{companyId}'],
    summary: 'company/{companyId}',
    description: 'Returns company details.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      companyId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CompanyDataCompanyInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CompanyCompanyId = os
  .route({
    method: 'PUT',
    path: '/V1/company/{companyId}',
    tags: ['company/{companyId}'],
    summary: 'company/{companyId}',
    description: 'Create or update a company account.',
    successDescription: '200 Success.',
  })
  .input(v.object({ companyId: v.string(), company: CompanyDataCompanyInterfaceSchema }))
  .output(CompanyDataCompanyInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CompanyCompanyId = os
  .route({
    method: 'DELETE',
    path: '/V1/company/{companyId}',
    tags: ['company/{companyId}'],
    summary: 'company/{companyId}',
    description:
      'Delete a company. Customers belonging to a company are not deleted with this request.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      companyId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanyCredits = os
  .route({
    method: 'GET',
    path: '/V1/companyCredits/',
    tags: ['companyCredits/'],
    summary: 'companyCredits/',
    description: 'Returns the list of credits for specified companies.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CompanyCreditDataCreditLimitSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanyCreditsCompanyCompanyId = os
  .route({
    method: 'GET',
    path: '/V1/companyCredits/company/{companyId}',
    tags: ['companyCredits/company/{companyId}'],
    summary: 'companyCredits/company/{companyId}',
    description: 'Returns data on the credit limit for a specified company.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      companyId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CompanyCreditDataCreditLimitInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanyCreditsHistory = os
  .route({
    method: 'GET',
    path: '/V1/companyCredits/history',
    tags: ['companyCredits/history'],
    summary: 'companyCredits/history',
    description: 'Returns the credit history for one or more companies.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CompanyCreditDataHistorySearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CompanyCreditsHistoryHistoryId = os
  .route({
    method: 'PUT',
    path: '/V1/companyCredits/history/{historyId}',
    tags: ['companyCredits/history/{historyId}'],
    summary: 'companyCredits/history/{historyId}',
    description: 'Update the PO Number and/or comment for a Reimburse transaction.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      historyId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
      purchaseOrder: v.optional(v.pipe(v.string(), v.description('[optional]'))),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompanyCreditsCreditId = os
  .route({
    method: 'GET',
    path: '/V1/companyCredits/{creditId}',
    tags: ['companyCredits/{creditId}'],
    summary: 'companyCredits/{creditId}',
    description: 'Returns data on the credit limit for a specified credit limit ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      creditId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(CompanyCreditDataCreditLimitInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CompanyCreditsCreditIdDecreaseBalance = os
  .route({
    method: 'POST',
    path: '/V1/companyCredits/{creditId}/decreaseBalance',
    tags: ['companyCredits/{creditId}/decreaseBalance'],
    summary: 'companyCredits/{creditId}/decreaseBalance',
    description:
      "Decreases the company credit with an Update, Reimburse, or Purchase transaction. This transaction increases company's outstanding balance and decreases company's available credit.",
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      creditId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
      currency: v.string(),
      operationType: v.pipe(v.number(), v.integer()),
      options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
      value: v.number(),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CompanyCreditsCreditIdIncreaseBalance = os
  .route({
    method: 'POST',
    path: '/V1/companyCredits/{creditId}/increaseBalance',
    tags: ['companyCredits/{creditId}/increaseBalance'],
    summary: 'companyCredits/{creditId}/increaseBalance',
    description:
      "Increases the company credit with an Allocate, Update, Refund, Revert, or Reimburse transaction. This transaction decreases company's outstanding balance and increases company's available credit.",
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      creditId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
      currency: v.string(),
      operationType: v.pipe(v.number(), v.integer()),
      options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
      value: v.number(),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CompanyCreditsId = os
  .route({
    method: 'PUT',
    path: '/V1/companyCredits/{id}',
    tags: ['companyCredits/{id}'],
    summary: 'companyCredits/{id}',
    description:
      'Update the following company credit attributes: credit currency, credit limit and setting to exceed credit.',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), creditLimit: CompanyCreditDataCreditLimitInterfaceSchema }))
  .output(CompanyCreditDataCreditLimitInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ConfigurableProductsVariation = os
  .route({
    method: 'PUT',
    path: '/V1/configurable-products/variation',
    tags: ['configurable-products/variation'],
    summary: 'configurable-products/variation',
    description: 'Generate variation based on same product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      options: v.array(ConfigurableProductDataOptionInterfaceSchema),
      product: CatalogDataProductInterfaceSchema,
    }),
  )
  .output(v.array(CatalogDataProductInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConfigurableProductsSkuChild = os
  .route({
    method: 'POST',
    path: '/V1/configurable-products/{sku}/child',
    tags: ['configurable-products/{sku}/child'],
    summary: 'configurable-products/{sku}/child',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string(), childSku: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigurableProductsSkuChildren = os
  .route({
    method: 'GET',
    path: '/V1/configurable-products/{sku}/children',
    tags: ['configurable-products/{sku}/children'],
    summary: 'configurable-products/{sku}/children',
    description: 'Get all children for Configurable product',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string() }))
  .output(v.array(CatalogDataProductInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConfigurableProductsSkuChildrenChildSku = os
  .route({
    method: 'DELETE',
    path: '/V1/configurable-products/{sku}/children/{childSku}',
    tags: ['configurable-products/{sku}/children/{childSku}'],
    summary: 'configurable-products/{sku}/children/{childSku}',
    description: 'Remove configurable product option',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string(), childSku: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConfigurableProductsSkuOptions = os
  .route({
    method: 'POST',
    path: '/V1/configurable-products/{sku}/options',
    tags: ['configurable-products/{sku}/options'],
    summary: 'configurable-products/{sku}/options',
    description: 'Save option',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string(), option: ConfigurableProductDataOptionInterfaceSchema }))
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigurableProductsSkuOptionsAll = os
  .route({
    method: 'GET',
    path: '/V1/configurable-products/{sku}/options/all',
    tags: ['configurable-products/{sku}/options/all'],
    summary: 'configurable-products/{sku}/options/all',
    description: 'Get all options for configurable product',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string() }))
  .output(v.array(ConfigurableProductDataOptionInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigurableProductsSkuOptionsId = os
  .route({
    method: 'GET',
    path: '/V1/configurable-products/{sku}/options/{id}',
    tags: ['configurable-products/{sku}/options/{id}'],
    summary: 'configurable-products/{sku}/options/{id}',
    description: 'Get option for configurable product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ConfigurableProductDataOptionInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ConfigurableProductsSkuOptionsId = os
  .route({
    method: 'PUT',
    path: '/V1/configurable-products/{sku}/options/{id}',
    tags: ['configurable-products/{sku}/options/{id}'],
    summary: 'configurable-products/{sku}/options/{id}',
    description: 'Save option',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      id: v.string(),
      option: ConfigurableProductDataOptionInterfaceSchema,
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConfigurableProductsSkuOptionsId = os
  .route({
    method: 'DELETE',
    path: '/V1/configurable-products/{sku}/options/{id}',
    tags: ['configurable-products/{sku}/options/{id}'],
    summary: 'configurable-products/{sku}/options/{id}',
    description: 'Remove option from configurable product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Coupons = os
  .route({
    method: 'POST',
    path: '/V1/coupons',
    tags: ['coupons'],
    summary: 'coupons',
    description: 'Save a coupon.',
    successDescription: '200 Success.',
  })
  .input(v.object({ coupon: SalesRuleDataCouponInterfaceSchema }))
  .output(SalesRuleDataCouponInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CouponsDeleteByCodes = os
  .route({
    method: 'POST',
    path: '/V1/coupons/deleteByCodes',
    tags: ['coupons/deleteByCodes'],
    summary: 'coupons/deleteByCodes',
    description: 'Delete coupon by coupon codes.',
    successDescription: '200 Success.',
  })
  .input(v.object({ codes: v.array(v.string()), ignoreInvalidCoupons: v.optional(v.boolean()) }))
  .output(SalesRuleDataCouponMassDeleteResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CouponsDeleteByIds = os
  .route({
    method: 'POST',
    path: '/V1/coupons/deleteByIds',
    tags: ['coupons/deleteByIds'],
    summary: 'coupons/deleteByIds',
    description: 'Delete coupon by coupon ids.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      ids: v.array(v.pipe(v.number(), v.integer())),
      ignoreInvalidCoupons: v.optional(v.boolean()),
    }),
  )
  .output(SalesRuleDataCouponMassDeleteResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CouponsGenerate = os
  .route({
    method: 'POST',
    path: '/V1/coupons/generate',
    tags: ['coupons/generate'],
    summary: 'coupons/generate',
    description: 'Generate coupon for a rule',
    successDescription: '200 Success.',
  })
  .input(v.object({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CouponsSearch = os
  .route({
    method: 'GET',
    path: '/V1/coupons/search',
    tags: ['coupons/search'],
    summary: 'coupons/search',
    description:
      'Retrieve a coupon using the specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#CouponRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SalesRuleDataCouponSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CouponsCouponId = os
  .route({
    method: 'GET',
    path: '/V1/coupons/{couponId}',
    tags: ['coupons/{couponId}'],
    summary: 'coupons/{couponId}',
    description: 'Get coupon by coupon id.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      couponId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesRuleDataCouponInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CouponsCouponId = os
  .route({
    method: 'PUT',
    path: '/V1/coupons/{couponId}',
    tags: ['coupons/{couponId}'],
    summary: 'coupons/{couponId}',
    description: 'Save a coupon.',
    successDescription: '200 Success.',
  })
  .input(v.object({ couponId: v.string(), coupon: SalesRuleDataCouponInterfaceSchema }))
  .output(SalesRuleDataCouponInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CouponsCouponId = os
  .route({
    method: 'DELETE',
    path: '/V1/coupons/{couponId}',
    tags: ['coupons/{couponId}'],
    summary: 'coupons/{couponId}',
    description: 'Delete coupon by coupon id.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      couponId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Creditmemo = os
  .route({
    method: 'POST',
    path: '/V1/creditmemo',
    tags: ['creditmemo'],
    summary: 'creditmemo',
    description: 'Performs persist operations for a specified credit memo.',
    successDescription: '200 Success.',
  })
  .input(v.object({ entity: SalesDataCreditmemoInterfaceSchema }))
  .output(SalesDataCreditmemoInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CreditmemoRefund = os
  .route({
    method: 'POST',
    path: '/V1/creditmemo/refund',
    tags: ['creditmemo/refund'],
    summary: 'creditmemo/refund',
    description: 'Prepare creditmemo to refund and save it.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      creditmemo: SalesDataCreditmemoInterfaceSchema,
      offlineRequested: v.optional(v.boolean()),
    }),
  )
  .output(SalesDataCreditmemoInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CreditmemoId = os
  .route({
    method: 'GET',
    path: '/V1/creditmemo/{id}',
    tags: ['creditmemo/{id}'],
    summary: 'creditmemo/{id}',
    description: 'Loads a specified credit memo.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesDataCreditmemoInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CreditmemoId = os
  .route({
    method: 'PUT',
    path: '/V1/creditmemo/{id}',
    tags: ['creditmemo/{id}'],
    summary: 'creditmemo/{id}',
    description: 'Cancels a specified credit memo.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CreditmemoIdComments = os
  .route({
    method: 'GET',
    path: '/V1/creditmemo/{id}/comments',
    tags: ['creditmemo/{id}/comments'],
    summary: 'creditmemo/{id}/comments',
    description: 'Lists comments for a specified credit memo.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesDataCreditmemoCommentSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CreditmemoIdComments = os
  .route({
    method: 'POST',
    path: '/V1/creditmemo/{id}/comments',
    tags: ['creditmemo/{id}/comments'],
    summary: 'creditmemo/{id}/comments',
    description: 'Performs persist operations for a specified entity.',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), entity: SalesDataCreditmemoCommentInterfaceSchema }))
  .output(SalesDataCreditmemoCommentInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CreditmemoIdEmails = os
  .route({
    method: 'POST',
    path: '/V1/creditmemo/{id}/emails',
    tags: ['creditmemo/{id}/emails'],
    summary: 'creditmemo/{id}/emails',
    description: 'Emails a user a specified credit memo.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Creditmemos = os
  .route({
    method: 'GET',
    path: '/V1/creditmemos',
    tags: ['creditmemos'],
    summary: 'creditmemos',
    description:
      'Lists credit memos that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#CreditmemoRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SalesDataCreditmemoSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerGroups = os
  .route({
    method: 'POST',
    path: '/V1/customerGroups',
    tags: ['customerGroups'],
    summary: 'customerGroups',
    description: 'Save customer group.',
    successDescription: '200 Success.',
  })
  .input(v.object({ group: CustomerDataGroupInterfaceSchema }))
  .output(CustomerDataGroupInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerGroupsDefault = os
  .route({
    method: 'GET',
    path: '/V1/customerGroups/default',
    tags: ['customerGroups/default'],
    summary: 'customerGroups/default',
    description: 'Get default customer group.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      storeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CustomerDataGroupInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomerGroupsDefaultId = os
  .route({
    method: 'PUT',
    path: '/V1/customerGroups/default/{id}',
    tags: ['customerGroups/default/{id}'],
    summary: 'customerGroups/default/{id}',
    description: 'Set system default customer group.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerGroupsDefaultStoreId = os
  .route({
    method: 'GET',
    path: '/V1/customerGroups/default/{storeId}',
    tags: ['customerGroups/default/{storeId}'],
    summary: 'customerGroups/default/{storeId}',
    description: 'Get default customer group.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CustomerDataGroupInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerGroupsSearch = os
  .route({
    method: 'GET',
    path: '/V1/customerGroups/search',
    tags: ['customerGroups/search'],
    summary: 'customerGroups/search',
    description:
      'Retrieve customer groups. The list of groups can be filtered to exclude the NOT_LOGGED_IN group using the first parameter and/or it can be filtered by tax class. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#GroupRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CustomerDataGroupSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerGroupsId = os
  .route({
    method: 'GET',
    path: '/V1/customerGroups/{id}',
    tags: ['customerGroups/{id}'],
    summary: 'customerGroups/{id}',
    description: 'Get customer group by group ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CustomerDataGroupInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomerGroupsId = os
  .route({
    method: 'PUT',
    path: '/V1/customerGroups/{id}',
    tags: ['customerGroups/{id}'],
    summary: 'customerGroups/{id}',
    description: 'Save customer group.',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), group: CustomerDataGroupInterfaceSchema }))
  .output(CustomerDataGroupInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomerGroupsId = os
  .route({
    method: 'DELETE',
    path: '/V1/customerGroups/{id}',
    tags: ['customerGroups/{id}'],
    summary: 'customerGroups/{id}',
    description: 'Delete customer group by ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerGroupsIdPermissions = os
  .route({
    method: 'GET',
    path: '/V1/customerGroups/{id}/permissions',
    tags: ['customerGroups/{id}/permissions'],
    summary: 'customerGroups/{id}/permissions',
    description: 'Check if customer group can be deleted.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Customers = os
  .route({
    method: 'POST',
    path: '/V1/customers',
    tags: ['customers'],
    summary: 'customers',
    description:
      'Create customer account. Perform necessary business operations like sending email.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customer: CustomerDataCustomerInterfaceSchema,
      password: v.optional(v.string()),
      redirectUrl: v.optional(v.string()),
    }),
  )
  .output(CustomerDataCustomerInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/V1/customers/addresses/{addressId}',
    tags: ['customers/addresses/{addressId}'],
    summary: 'customers/addresses/{addressId}',
    description: 'Retrieve customer address.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      addressId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CustomerDataAddressInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersConfirm = os
  .route({
    method: 'POST',
    path: '/V1/customers/confirm',
    tags: ['customers/confirm'],
    summary: 'customers/confirm',
    description: 'Resend confirmation email.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      email: v.string(),
      redirectUrl: v.optional(v.string()),
      websiteId: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersIsEmailAvailable = os
  .route({
    method: 'POST',
    path: '/V1/customers/isEmailAvailable',
    tags: ['customers/isEmailAvailable'],
    summary: 'customers/isEmailAvailable',
    description: 'Check if given email is associated with a customer account in given website.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customerEmail: v.string(),
      websiteId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('If not set, will use the current websiteId'),
        ),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersMe = os
  .route({
    method: 'GET',
    path: '/V1/customers/me',
    tags: ['customers/me'],
    summary: 'customers/me',
    description: 'Get customer by Customer ID.',
    successDescription: '200 Success.',
  })
  .output(CustomerDataCustomerInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomersMe = os
  .route({
    method: 'PUT',
    path: '/V1/customers/me',
    tags: ['customers/me'],
    summary: 'customers/me',
    description: 'Create or update a customer.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customer: CustomerDataCustomerInterfaceSchema,
      passwordHash: v.optional(v.string()),
    }),
  )
  .output(CustomerDataCustomerInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomersMeActivate = os
  .route({
    method: 'PUT',
    path: '/V1/customers/me/activate',
    tags: ['customers/me/activate'],
    summary: 'customers/me/activate',
    description: 'Activate a customer account using a key that was sent in a confirmation email.',
    successDescription: '200 Success.',
  })
  .input(v.object({ confirmationKey: v.string() }))
  .output(CustomerDataCustomerInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersMeBillingAddress = os
  .route({
    method: 'GET',
    path: '/V1/customers/me/billingAddress',
    tags: ['customers/me/billingAddress'],
    summary: 'customers/me/billingAddress',
    description: 'Retrieve default billing address for the given customerId.',
    successDescription: '200 Success.',
  })
  .output(CustomerDataAddressInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomersMePassword = os
  .route({
    method: 'PUT',
    path: '/V1/customers/me/password',
    tags: ['customers/me/password'],
    summary: 'customers/me/password',
    description: 'Change customer password.',
    successDescription: '200 Success.',
  })
  .input(v.object({ currentPassword: v.string(), newPassword: v.string() }))
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersMeShippingAddress = os
  .route({
    method: 'GET',
    path: '/V1/customers/me/shippingAddress',
    tags: ['customers/me/shippingAddress'],
    summary: 'customers/me/shippingAddress',
    description: 'Retrieve default shipping address for the given customerId.',
    successDescription: '200 Success.',
  })
  .output(CustomerDataAddressInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomersPassword = os
  .route({
    method: 'PUT',
    path: '/V1/customers/password',
    tags: ['customers/password'],
    summary: 'customers/password',
    description: 'Send an email to the customer with a password reset link.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      email: v.string(),
      template: v.string(),
      websiteId: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersResetPassword = os
  .route({
    method: 'POST',
    path: '/V1/customers/resetPassword',
    tags: ['customers/resetPassword'],
    summary: 'customers/resetPassword',
    description: 'Reset customer password.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('If empty value given then the customer will be matched by the RP token.'),
      ),
      newPassword: v.string(),
      resetToken: v.string(),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersSearch = os
  .route({
    method: 'GET',
    path: '/V1/customers/search',
    tags: ['customers/search'],
    summary: 'customers/search',
    description:
      'Retrieve customers which match a specified criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#CustomerRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CustomerDataCustomerSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomersValidate = os
  .route({
    method: 'PUT',
    path: '/V1/customers/validate',
    tags: ['customers/validate'],
    summary: 'customers/validate',
    description: 'Validate customer data.',
    successDescription: '200 Success.',
  })
  .input(v.object({ customer: CustomerDataCustomerInterfaceSchema }))
  .output(CustomerDataValidationResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerId = os
  .route({
    method: 'GET',
    path: '/V1/customers/{customerId}',
    tags: ['customers/{customerId}'],
    summary: 'customers/{customerId}',
    description: 'Get customer by Customer ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CustomerDataCustomerInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomersCustomerId = os
  .route({
    method: 'PUT',
    path: '/V1/customers/{customerId}',
    tags: ['customers/{customerId}'],
    summary: 'customers/{customerId}',
    description: 'Create or update a customer.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customerId: v.string(),
      customer: CustomerDataCustomerInterfaceSchema,
      passwordHash: v.optional(v.string()),
    }),
  )
  .output(CustomerDataCustomerInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersCustomerId = os
  .route({
    method: 'DELETE',
    path: '/V1/customers/{customerId}',
    tags: ['customers/{customerId}'],
    summary: 'customers/{customerId}',
    description: 'Delete customer by Customer ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerIdBillingAddress = os
  .route({
    method: 'GET',
    path: '/V1/customers/{customerId}/billingAddress',
    tags: ['customers/{customerId}/billingAddress'],
    summary: 'customers/{customerId}/billingAddress',
    description: 'Retrieve default billing address for the given customerId.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CustomerDataAddressInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerIdCarts = os
  .route({
    method: 'POST',
    path: '/V1/customers/{customerId}/carts',
    tags: ['customers/{customerId}/carts'],
    summary: 'customers/{customerId}/carts',
    description:
      'Creates an empty cart and quote for a specified customer if customer does not have a cart yet.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerIdConfirm = os
  .route({
    method: 'GET',
    path: '/V1/customers/{customerId}/confirm',
    tags: ['customers/{customerId}/confirm'],
    summary: 'customers/{customerId}/confirm',
    description: 'Gets the account confirmation status.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkToken = os
  .route({
    method: 'GET',
    path: '/V1/customers/{customerId}/password/resetLinkToken/{resetPasswordLinkToken}',
    tags: ['customers/{customerId}/password/resetLinkToken/{resetPasswordLinkToken}'],
    summary: 'customers/{customerId}/password/resetLinkToken/{resetPasswordLinkToken}',
    description: 'Check if password reset token is valid.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      resetPasswordLinkToken: v.string(),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('True if the token is valid')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerIdPermissionsReadonly = os
  .route({
    method: 'GET',
    path: '/V1/customers/{customerId}/permissions/readonly',
    tags: ['customers/{customerId}/permissions/readonly'],
    summary: 'customers/{customerId}/permissions/readonly',
    description: 'Check if customer can be deleted.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerIdShippingAddress = os
  .route({
    method: 'GET',
    path: '/V1/customers/{customerId}/shippingAddress',
    tags: ['customers/{customerId}/shippingAddress'],
    summary: 'customers/{customerId}/shippingAddress',
    description: 'Retrieve default shipping address for the given customerId.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CustomerDataAddressInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CustomersEmailActivate = os
  .route({
    method: 'PUT',
    path: '/V1/customers/{email}/activate',
    tags: ['customers/{email}/activate'],
    summary: 'customers/{email}/activate',
    description: 'Activate a customer account using a key that was sent in a confirmation email.',
    successDescription: '200 Success.',
  })
  .input(v.object({ email: v.string(), confirmationKey: v.string() }))
  .output(CustomerDataCustomerInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DirectoryCountries = os
  .route({
    method: 'GET',
    path: '/V1/directory/countries',
    tags: ['directory/countries'],
    summary: 'directory/countries',
    description: 'Get all countries and regions information for the store.',
    successDescription: '200 Success.',
  })
  .output(v.array(DirectoryDataCountryInformationInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DirectoryCountriesCountryId = os
  .route({
    method: 'GET',
    path: '/V1/directory/countries/{countryId}',
    tags: ['directory/countries/{countryId}'],
    summary: 'directory/countries/{countryId}',
    description: 'Get country and region information for the store.',
    successDescription: '200 Success.',
  })
  .input(v.object({ countryId: v.string() }))
  .output(DirectoryDataCountryInformationInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DirectoryCurrency = os
  .route({
    method: 'GET',
    path: '/V1/directory/currency',
    tags: ['directory/currency'],
    summary: 'directory/currency',
    description: 'Get currency information for the store.',
    successDescription: '200 Success.',
  })
  .output(DirectoryDataCurrencyInformationInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EavAttributeSets = os
  .route({
    method: 'POST',
    path: '/V1/eav/attribute-sets',
    tags: ['eav/attribute-sets'],
    summary: 'eav/attribute-sets',
    description: 'Create attribute set from data',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      attributeSet: EavDataAttributeSetInterfaceSchema,
      entityTypeCode: v.string(),
      skeletonId: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(EavDataAttributeSetInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EavAttributeSetsList = os
  .route({
    method: 'GET',
    path: '/V1/eav/attribute-sets/list',
    tags: ['eav/attribute-sets/list'],
    summary: 'eav/attribute-sets/list',
    description:
      'Retrieve list of Attribute Sets This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#AttributeSetRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(EavDataAttributeSetSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EavAttributeSetsAttributeSetId = os
  .route({
    method: 'GET',
    path: '/V1/eav/attribute-sets/{attributeSetId}',
    tags: ['eav/attribute-sets/{attributeSetId}'],
    summary: 'eav/attribute-sets/{attributeSetId}',
    description: 'Retrieve attribute set information based on given ID',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      attributeSetId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EavDataAttributeSetInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EavAttributeSetsAttributeSetId = os
  .route({
    method: 'PUT',
    path: '/V1/eav/attribute-sets/{attributeSetId}',
    tags: ['eav/attribute-sets/{attributeSetId}'],
    summary: 'eav/attribute-sets/{attributeSetId}',
    description: 'Save attribute set data',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeSetId: v.string(), attributeSet: EavDataAttributeSetInterfaceSchema }))
  .output(EavDataAttributeSetInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EavAttributeSetsAttributeSetId = os
  .route({
    method: 'DELETE',
    path: '/V1/eav/attribute-sets/{attributeSetId}',
    tags: ['eav/attribute-sets/{attributeSetId}'],
    summary: 'eav/attribute-sets/{attributeSetId}',
    description: 'Remove attribute set by given ID',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      attributeSetId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GiftWrappings = os
  .route({
    method: 'GET',
    path: '/V1/gift-wrappings',
    tags: ['gift-wrappings'],
    summary: 'gift-wrappings',
    description: 'Return list of gift wrapping data objects based on search criteria',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(GiftWrappingDataWrappingSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GiftWrappings = os
  .route({
    method: 'POST',
    path: '/V1/gift-wrappings',
    tags: ['gift-wrappings'],
    summary: 'gift-wrappings',
    description: 'Create/Update new gift wrapping with data object values',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      data: GiftWrappingDataWrappingInterfaceSchema,
      storeId: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(GiftWrappingDataWrappingInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GiftWrappingsId = os
  .route({
    method: 'GET',
    path: '/V1/gift-wrappings/{id}',
    tags: ['gift-wrappings/{id}'],
    summary: 'gift-wrappings/{id}',
    description: 'Return data object for specified wrapping ID and store.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      storeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(GiftWrappingDataWrappingInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1GiftWrappingsId = os
  .route({
    method: 'DELETE',
    path: '/V1/gift-wrappings/{id}',
    tags: ['gift-wrappings/{id}'],
    summary: 'gift-wrappings/{id}',
    description: 'Delete gift wrapping',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GiftWrappingsWrappingId = os
  .route({
    method: 'PUT',
    path: '/V1/gift-wrappings/{wrappingId}',
    tags: ['gift-wrappings/{wrappingId}'],
    summary: 'gift-wrappings/{wrappingId}',
    description: 'Create/Update new gift wrapping with data object values',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      wrappingId: v.string(),
      data: GiftWrappingDataWrappingInterfaceSchema,
      storeId: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(GiftWrappingDataWrappingInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GiftregistryMineEstimateShippingMethods = os
  .route({
    method: 'POST',
    path: '/V1/giftregistry/mine/estimate-shipping-methods',
    tags: ['giftregistry/mine/estimate-shipping-methods'],
    summary: 'giftregistry/mine/estimate-shipping-methods',
    description: 'Estimate shipping',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      registryId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The estimate registry id'),
      ),
    }),
  )
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCarts = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts',
    tags: ['guest-carts'],
    summary: 'guest-carts',
    description:
      'Enable an customer or guest user to create an empty cart and quote for an anonymous customer.',
    successDescription: '200 Success.',
  })
  .output(v.pipe(v.string(), v.description('Cart ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartId = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}',
    tags: ['guest-carts/{cartId}'],
    summary: 'guest-carts/{cartId}',
    description: 'Enable a guest user to return information for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(QuoteDataCartInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuestCartsCartId = os
  .route({
    method: 'PUT',
    path: '/V1/guest-carts/{cartId}',
    tags: ['guest-carts/{cartId}'],
    summary: 'guest-carts/{cartId}',
    description: 'Assign a specified customer to a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
      storeId: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdBillingAddress = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/billing-address',
    tags: ['guest-carts/{cartId}/billing-address'],
    summary: 'guest-carts/{cartId}/billing-address',
    description: 'Return the billing address for a specified quote.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(QuoteDataAddressInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdBillingAddress = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/billing-address',
    tags: ['guest-carts/{cartId}/billing-address'],
    summary: 'guest-carts/{cartId}/billing-address',
    description: 'Assign a specified billing address to a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      address: QuoteDataAddressInterfaceSchema,
      useForShipping: v.optional(v.boolean()),
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdCheckoutFields = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/checkout-fields',
    tags: ['guest-carts/{cartId}/checkout-fields'],
    summary: 'guest-carts/{cartId}/checkout-fields',
    successStatus: 201,
  })
  .input(
    v.object({ cartId: v.string(), serviceSelection: v.array(FrameworkAttributeInterfaceSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuestCartsCartIdCollectTotals = os
  .route({
    method: 'PUT',
    path: '/V1/guest-carts/{cartId}/collect-totals',
    tags: ['guest-carts/{cartId}/collect-totals'],
    summary: 'guest-carts/{cartId}/collect-totals',
    description:
      'Set shipping/billing methods and additional data for cart and collect totals for guest.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      additionalData: v.optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
      shippingCarrierCode: v.optional(v.pipe(v.string(), v.description('The carrier code.'))),
      shippingMethodCode: v.optional(
        v.pipe(v.string(), v.description('The shipping method code.')),
      ),
    }),
  )
  .output(QuoteDataTotalsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuestCartsCartIdCollectionPointSearchRequest = os
  .route({
    method: 'PUT',
    path: '/V1/guest-carts/{cartId}/collection-point/search-request',
    tags: ['guest-carts/{cartId}/collection-point/search-request'],
    summary: 'guest-carts/{cartId}/collection-point/search-request',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), countryId: v.string(), postcode: v.string() }))
  .output(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1GuestCartsCartIdCollectionPointSearchRequest = os
  .route({
    method: 'DELETE',
    path: '/V1/guest-carts/{cartId}/collection-point/search-request',
    tags: ['guest-carts/{cartId}/collection-point/search-request'],
    summary: 'guest-carts/{cartId}/collection-point/search-request',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdCollectionPointSearchResult = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/collection-point/search-result',
    tags: ['guest-carts/{cartId}/collection-point/search-result'],
    summary: 'guest-carts/{cartId}/collection-point/search-result',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(v.array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdCollectionPointSelect = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/collection-point/select',
    tags: ['guest-carts/{cartId}/collection-point/select'],
    summary: 'guest-carts/{cartId}/collection-point/select',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), entityId: v.pipe(v.number(), v.integer()) }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdCoupons = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/coupons',
    tags: ['guest-carts/{cartId}/coupons'],
    summary: 'guest-carts/{cartId}/coupons',
    description: 'Return information for a coupon in a specified cart.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(v.pipe(v.string(), v.description('The coupon code data.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1GuestCartsCartIdCoupons = os
  .route({
    method: 'DELETE',
    path: '/V1/guest-carts/{cartId}/coupons',
    tags: ['guest-carts/{cartId}/coupons'],
    summary: 'guest-carts/{cartId}/coupons',
    description: 'Delete a coupon from a specified cart.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuestCartsCartIdCouponsCouponCode = os
  .route({
    method: 'PUT',
    path: '/V1/guest-carts/{cartId}/coupons/{couponCode}',
    tags: ['guest-carts/{cartId}/coupons/{couponCode}'],
    summary: 'guest-carts/{cartId}/coupons/{couponCode}',
    description: 'Add a coupon by code to a specified cart.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), couponCode: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdDeliveryOption = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/delivery-option',
    tags: ['guest-carts/{cartId}/delivery-option'],
    summary: 'guest-carts/{cartId}/delivery-option',
    description: 'Handle selected delivery option.',
    successStatus: 201,
  })
  .input(v.object({ cartId: v.string(), selectedOption: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdEstimateShippingMethods = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/estimate-shipping-methods',
    tags: ['guest-carts/{cartId}/estimate-shipping-methods'],
    summary: 'guest-carts/{cartId}/estimate-shipping-methods',
    description: 'Estimate shipping by address and return list of available shipping methods',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), address: QuoteDataAddressInterfaceSchema }))
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdGiftMessage = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/gift-message',
    tags: ['guest-carts/{cartId}/gift-message'],
    summary: 'guest-carts/{cartId}/gift-message',
    description: 'Return the gift message for a specified order.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(GiftMessageDataMessageInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdGiftMessage = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/gift-message',
    tags: ['guest-carts/{cartId}/gift-message'],
    summary: 'guest-carts/{cartId}/gift-message',
    description: 'Set the gift message for an entire order.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), giftMessage: GiftMessageDataMessageInterfaceSchema }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdGiftMessageItemId = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/gift-message/{itemId}',
    tags: ['guest-carts/{cartId}/gift-message/{itemId}'],
    summary: 'guest-carts/{cartId}/gift-message/{itemId}',
    description: 'Return the gift message for a specified item in a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(GiftMessageDataMessageInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdGiftMessageItemId = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/gift-message/{itemId}',
    tags: ['guest-carts/{cartId}/gift-message/{itemId}'],
    summary: 'guest-carts/{cartId}/gift-message/{itemId}',
    description: 'Set the gift message for a specified item in a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      giftMessage: GiftMessageDataMessageInterfaceSchema,
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdItems = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/items',
    tags: ['guest-carts/{cartId}/items'],
    summary: 'guest-carts/{cartId}/items',
    description: 'List items that are assigned to a specified cart.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(v.pipe(v.array(QuoteDataCartItemInterfaceSchema), v.description('Array of items.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdItems = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/items',
    tags: ['guest-carts/{cartId}/items'],
    summary: 'guest-carts/{cartId}/items',
    description: 'Add/update the specified cart item.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), cartItem: QuoteDataCartItemInterfaceSchema }))
  .output(QuoteDataCartItemInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuestCartsCartIdItemsItemId = os
  .route({
    method: 'PUT',
    path: '/V1/guest-carts/{cartId}/items/{itemId}',
    tags: ['guest-carts/{cartId}/items/{itemId}'],
    summary: 'guest-carts/{cartId}/items/{itemId}',
    description: 'Add/update the specified cart item.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      itemId: v.string(),
      cartItem: QuoteDataCartItemInterfaceSchema,
    }),
  )
  .output(QuoteDataCartItemInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1GuestCartsCartIdItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/V1/guest-carts/{cartId}/items/{itemId}',
    tags: ['guest-carts/{cartId}/items/{itemId}'],
    summary: 'guest-carts/{cartId}/items/{itemId}',
    description: 'Remove the specified item from the specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuestCartsCartIdOrder = os
  .route({
    method: 'PUT',
    path: '/V1/guest-carts/{cartId}/order',
    tags: ['guest-carts/{cartId}/order'],
    summary: 'guest-carts/{cartId}/order',
    description: 'Place an order for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({ cartId: v.string(), paymentMethod: v.optional(QuoteDataPaymentInterfaceSchema) }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdPaymentInformation = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/payment-information',
    tags: ['guest-carts/{cartId}/payment-information'],
    summary: 'guest-carts/{cartId}/payment-information',
    description: 'Get payment information',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(CheckoutDataPaymentDetailsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdPaymentInformation = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/payment-information',
    tags: ['guest-carts/{cartId}/payment-information'],
    summary: 'guest-carts/{cartId}/payment-information',
    description: 'Set payment information and place order for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
      email: v.string(),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdPaymentMethods = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/payment-methods',
    tags: ['guest-carts/{cartId}/payment-methods'],
    summary: 'guest-carts/{cartId}/payment-methods',
    description:
      'List available payment methods for a specified shopping cart. This call returns an array of objects, but detailed information about each object’s attributes might not be included.  See https://devdocs.magento.com/codelinks/attributes.html#GuestPaymentMethodManagementInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(
    v.pipe(
      v.array(QuoteDataPaymentMethodInterfaceSchema),
      v.description('Array of payment methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdSelectedPaymentMethod = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/selected-payment-method',
    tags: ['guest-carts/{cartId}/selected-payment-method'],
    summary: 'guest-carts/{cartId}/selected-payment-method',
    description: 'Return the payment method for a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(QuoteDataPaymentInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1GuestCartsCartIdSelectedPaymentMethod = os
  .route({
    method: 'PUT',
    path: '/V1/guest-carts/{cartId}/selected-payment-method',
    tags: ['guest-carts/{cartId}/selected-payment-method'],
    summary: 'guest-carts/{cartId}/selected-payment-method',
    description: 'Add a specified payment method to a specified shopping cart.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), method: QuoteDataPaymentInterfaceSchema }))
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Payment method ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdSetPaymentInformation = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/set-payment-information',
    tags: ['guest-carts/{cartId}/set-payment-information'],
    summary: 'guest-carts/{cartId}/set-payment-information',
    description: 'Set payment information for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
      email: v.string(),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdShippingInformation = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/shipping-information',
    tags: ['guest-carts/{cartId}/shipping-information'],
    summary: 'guest-carts/{cartId}/shipping-information',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      addressInformation: CheckoutDataShippingInformationInterfaceSchema,
    }),
  )
  .output(CheckoutDataPaymentDetailsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdShippingMethods = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/shipping-methods',
    tags: ['guest-carts/{cartId}/shipping-methods'],
    summary: 'guest-carts/{cartId}/shipping-methods',
    description: 'List applicable shipping methods for a specified quote.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1GuestCartsCartIdTotals = os
  .route({
    method: 'GET',
    path: '/V1/guest-carts/{cartId}/totals',
    tags: ['guest-carts/{cartId}/totals'],
    summary: 'guest-carts/{cartId}/totals',
    description: 'Return quote totals data for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string() }))
  .output(QuoteDataTotalsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestCartsCartIdTotalsInformation = os
  .route({
    method: 'POST',
    path: '/V1/guest-carts/{cartId}/totals-information',
    tags: ['guest-carts/{cartId}/totals-information'],
    summary: 'guest-carts/{cartId}/totals-information',
    description: 'Calculate quote totals based on address and shipping method.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
    }),
  )
  .output(QuoteDataTotalsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GuestGiftregistryCartIdEstimateShippingMethods = os
  .route({
    method: 'POST',
    path: '/V1/guest-giftregistry/{cartId}/estimate-shipping-methods',
    tags: ['guest-giftregistry/{cartId}/estimate-shipping-methods'],
    summary: 'guest-giftregistry/{cartId}/estimate-shipping-methods',
    description: 'Estimate shipping',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      registryId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The estimate registry id'),
      ),
    }),
  )
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1HierarchyMoveId = os
  .route({
    method: 'PUT',
    path: '/V1/hierarchy/move/{id}',
    tags: ['hierarchy/move/{id}'],
    summary: 'hierarchy/move/{id}',
    description: 'Moves teams and users within the company structure.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      newParentId: v.pipe(v.number(), v.integer()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1HierarchyId = os
  .route({
    method: 'GET',
    path: '/V1/hierarchy/{id}',
    tags: ['hierarchy/{id}'],
    summary: 'hierarchy/{id}',
    description: 'Returns the list of teams and company users in the company structure.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(CompanyDataHierarchyInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IntegrationAdminToken = os
  .route({
    method: 'POST',
    path: '/V1/integration/admin/token',
    tags: ['integration/admin/token'],
    summary: 'integration/admin/token',
    description: 'Create access token for admin given the admin credentials.',
    successDescription: '200 Success.',
  })
  .input(v.object({ password: v.string(), username: v.string() }))
  .output(v.pipe(v.string(), v.description('Token created')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IntegrationCustomerToken = os
  .route({
    method: 'POST',
    path: '/V1/integration/customer/token',
    tags: ['integration/customer/token'],
    summary: 'integration/customer/token',
    description: 'Create access token for admin given the customer credentials.',
    successDescription: '200 Success.',
  })
  .input(v.object({ password: v.string(), username: v.string() }))
  .output(v.pipe(v.string(), v.description('Token created')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoiceInvoiceIdRefund = os
  .route({
    method: 'POST',
    path: '/V1/invoice/{invoiceId}/refund',
    tags: ['invoice/{invoiceId}/refund'],
    summary: 'invoice/{invoiceId}/refund',
    description: 'Create refund for invoice',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      invoiceId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      appendComment: v.optional(v.boolean()),
      arguments: v.optional(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
      comment: v.optional(SalesDataCreditmemoCommentCreationInterfaceSchema),
      isOnline: v.optional(v.boolean()),
      items: v.optional(v.array(SalesDataCreditmemoItemCreationInterfaceSchema)),
      notify: v.optional(v.boolean()),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Invoices = os
  .route({
    method: 'GET',
    path: '/V1/invoices',
    tags: ['invoices'],
    summary: 'invoices',
    description:
      'Lists invoices that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#InvoiceRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SalesDataInvoiceSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Invoices = os
  .route({
    method: 'POST',
    path: '/V1/invoices/',
    tags: ['invoices/'],
    summary: 'invoices/',
    description: 'Performs persist operations for a specified invoice.',
    successDescription: '200 Success.',
  })
  .input(v.object({ entity: SalesDataInvoiceInterfaceSchema }))
  .output(SalesDataInvoiceInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoicesComments = os
  .route({
    method: 'POST',
    path: '/V1/invoices/comments',
    tags: ['invoices/comments'],
    summary: 'invoices/comments',
    description: 'Performs persist operations for a specified invoice comment.',
    successDescription: '200 Success.',
  })
  .input(v.object({ entity: SalesDataInvoiceCommentInterfaceSchema }))
  .output(SalesDataInvoiceCommentInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InvoicesId = os
  .route({
    method: 'GET',
    path: '/V1/invoices/{id}',
    tags: ['invoices/{id}'],
    summary: 'invoices/{id}',
    description: 'Loads a specified invoice.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesDataInvoiceInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoicesIdCapture = os
  .route({
    method: 'POST',
    path: '/V1/invoices/{id}/capture',
    tags: ['invoices/{id}/capture'],
    summary: 'invoices/{id}/capture',
    description: 'Sets invoice capture.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InvoicesIdComments = os
  .route({
    method: 'GET',
    path: '/V1/invoices/{id}/comments',
    tags: ['invoices/{id}/comments'],
    summary: 'invoices/{id}/comments',
    description: 'Lists comments for a specified invoice.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesDataInvoiceCommentSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoicesIdEmails = os
  .route({
    method: 'POST',
    path: '/V1/invoices/{id}/emails',
    tags: ['invoices/{id}/emails'],
    summary: 'invoices/{id}/emails',
    description: 'Emails a user a specified invoice.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoicesIdVoid = os
  .route({
    method: 'POST',
    path: '/V1/invoices/{id}/void',
    tags: ['invoices/{id}/void'],
    summary: 'invoices/{id}/void',
    description: 'Voids a specified invoice.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Modules = os
  .route({
    method: 'GET',
    path: '/V1/modules',
    tags: ['modules'],
    summary: 'modules',
    description: 'Returns an array of enabled modules',
    successDescription: '200 Success.',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NegotiableCartsCartIdBillingAddress = os
  .route({
    method: 'GET',
    path: '/V1/negotiable-carts/{cartId}/billing-address',
    tags: ['negotiable-carts/{cartId}/billing-address'],
    summary: 'negotiable-carts/{cartId}/billing-address',
    description: 'Returns the billing address for a specified quote.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(QuoteDataAddressInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableCartsCartIdBillingAddress = os
  .route({
    method: 'POST',
    path: '/V1/negotiable-carts/{cartId}/billing-address',
    tags: ['negotiable-carts/{cartId}/billing-address'],
    summary: 'negotiable-carts/{cartId}/billing-address',
    description: 'Assigns a specified billing address to a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      address: QuoteDataAddressInterfaceSchema,
      useForShipping: v.optional(v.boolean()),
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1NegotiableCartsCartIdCoupons = os
  .route({
    method: 'DELETE',
    path: '/V1/negotiable-carts/{cartId}/coupons',
    tags: ['negotiable-carts/{cartId}/coupons'],
    summary: 'negotiable-carts/{cartId}/coupons',
    description: 'Deletes a coupon from a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1NegotiableCartsCartIdCouponsCouponCode = os
  .route({
    method: 'PUT',
    path: '/V1/negotiable-carts/{cartId}/coupons/{couponCode}',
    tags: ['negotiable-carts/{cartId}/coupons/{couponCode}'],
    summary: 'negotiable-carts/{cartId}/coupons/{couponCode}',
    description: 'Adds a coupon by code to a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      couponCode: v.string(),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableCartsCartIdEstimateShippingMethods = os
  .route({
    method: 'POST',
    path: '/V1/negotiable-carts/{cartId}/estimate-shipping-methods',
    tags: ['negotiable-carts/{cartId}/estimate-shipping-methods'],
    summary: 'negotiable-carts/{cartId}/estimate-shipping-methods',
    description: 'Estimate shipping by address and return list of available shipping methods',
    successDescription: '200 Success.',
  })
  .input(v.object({ cartId: v.string(), address: QuoteDataAddressInterfaceSchema }))
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressId = os
  .route({
    method: 'POST',
    path: '/V1/negotiable-carts/{cartId}/estimate-shipping-methods-by-address-id',
    tags: ['negotiable-carts/{cartId}/estimate-shipping-methods-by-address-id'],
    summary: 'negotiable-carts/{cartId}/estimate-shipping-methods-by-address-id',
    description: 'Estimate shipping',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      addressId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The estimate address id')),
    }),
  )
  .output(
    v.pipe(
      v.array(QuoteDataShippingMethodInterfaceSchema),
      v.description('An array of shipping methods.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableCartsCartIdGiftCards = os
  .route({
    method: 'POST',
    path: '/V1/negotiable-carts/{cartId}/giftCards',
    tags: ['negotiable-carts/{cartId}/giftCards'],
    summary: 'negotiable-carts/{cartId}/giftCards',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1NegotiableCartsCartIdGiftCardsGiftCardCode = os
  .route({
    method: 'DELETE',
    path: '/V1/negotiable-carts/{cartId}/giftCards/{giftCardCode}',
    tags: ['negotiable-carts/{cartId}/giftCards/{giftCardCode}'],
    summary: 'negotiable-carts/{cartId}/giftCards/{giftCardCode}',
    description: 'Remove GiftCard Account entity',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      giftCardCode: v.string(),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NegotiableCartsCartIdPaymentInformation = os
  .route({
    method: 'GET',
    path: '/V1/negotiable-carts/{cartId}/payment-information',
    tags: ['negotiable-carts/{cartId}/payment-information'],
    summary: 'negotiable-carts/{cartId}/payment-information',
    description: 'Get payment information',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CheckoutDataPaymentDetailsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableCartsCartIdPaymentInformation = os
  .route({
    method: 'POST',
    path: '/V1/negotiable-carts/{cartId}/payment-information',
    tags: ['negotiable-carts/{cartId}/payment-information'],
    summary: 'negotiable-carts/{cartId}/payment-information',
    description: 'Set payment information and place order for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableCartsCartIdSetPaymentInformation = os
  .route({
    method: 'POST',
    path: '/V1/negotiable-carts/{cartId}/set-payment-information',
    tags: ['negotiable-carts/{cartId}/set-payment-information'],
    summary: 'negotiable-carts/{cartId}/set-payment-information',
    description: 'Set payment information for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableCartsCartIdShippingInformation = os
  .route({
    method: 'POST',
    path: '/V1/negotiable-carts/{cartId}/shipping-information',
    tags: ['negotiable-carts/{cartId}/shipping-information'],
    summary: 'negotiable-carts/{cartId}/shipping-information',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      addressInformation: CheckoutDataShippingInformationInterfaceSchema,
    }),
  )
  .output(CheckoutDataPaymentDetailsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NegotiableCartsCartIdTotals = os
  .route({
    method: 'GET',
    path: '/V1/negotiable-carts/{cartId}/totals',
    tags: ['negotiable-carts/{cartId}/totals'],
    summary: 'negotiable-carts/{cartId}/totals',
    description: 'Returns quote totals data for a specified cart.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(QuoteDataTotalsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NegotiableQuoteAttachmentContent = os
  .route({
    method: 'GET',
    path: '/V1/negotiableQuote/attachmentContent',
    tags: ['negotiableQuote/attachmentContent'],
    summary: 'negotiableQuote/attachmentContent',
    description: 'Returns content for one or more files attached on the quote comment.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      attachmentIds: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    }),
  )
  .output(v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableQuoteDecline = os
  .route({
    method: 'POST',
    path: '/V1/negotiableQuote/decline',
    tags: ['negotiableQuote/decline'],
    summary: 'negotiableQuote/decline',
    description:
      'Decline the B2B quote. All custom pricing will be removed from this quote. The buyer will be able to place an order using their standard catalog prices and discounts.',
    successDescription: '200 Success.',
  })
  .input(v.object({ quoteId: v.pipe(v.number(), v.integer()), reason: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableQuotePricesUpdated = os
  .route({
    method: 'POST',
    path: '/V1/negotiableQuote/pricesUpdated',
    tags: ['negotiableQuote/pricesUpdated'],
    summary: 'negotiableQuote/pricesUpdated',
    description:
      "Refreshes item prices, taxes, discounts, cart rules in the negotiable quote as per the latest changes in the catalog / shared catalog and in the price rules. Depending on the negotiable quote state and totals, all or just some of quote numbers will be recalculated. 'Update Prices' parameter forces refresh on any quote that is not locked for admin user, including the quotes with a negotiated price. The request can be applied to one or more quotes at the same time.",
    successDescription: '200 Success.',
  })
  .input(v.object({ quoteIds: v.array(v.pipe(v.number(), v.integer())) }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableQuoteRequest = os
  .route({
    method: 'POST',
    path: '/V1/negotiableQuote/request',
    tags: ['negotiableQuote/request'],
    summary: 'negotiableQuote/request',
    description:
      'Create a B2B quote based on a regular Magento quote. If the B2B quote requires a shipping address (for negotiation or tax calculations), add it to the regular quote before you create a B2B quote.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      comment: v.optional(v.string()),
      files: v.optional(v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
      quoteId: v.pipe(v.number(), v.integer()),
      quoteName: v.string(),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NegotiableQuoteSubmitToCustomer = os
  .route({
    method: 'POST',
    path: '/V1/negotiableQuote/submitToCustomer',
    tags: ['negotiableQuote/submitToCustomer'],
    summary: 'negotiableQuote/submitToCustomer',
    description:
      "Submit the B2B quote to the customer. The quote status for the customer will be changed to 'Updated', and the customer can work with the quote.",
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      comment: v.optional(v.string()),
      files: v.optional(v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
      quoteId: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1NegotiableQuoteQuoteId = os
  .route({
    method: 'PUT',
    path: '/V1/negotiableQuote/{quoteId}',
    tags: ['negotiableQuote/{quoteId}'],
    summary: 'negotiableQuote/{quoteId}',
    description: 'Save quote',
  })
  .input(v.object({ quoteId: v.string(), quote: QuoteDataCartInterfaceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NegotiableQuoteQuoteIdComments = os
  .route({
    method: 'GET',
    path: '/V1/negotiableQuote/{quoteId}/comments',
    tags: ['negotiableQuote/{quoteId}/comments'],
    summary: 'negotiableQuote/{quoteId}/comments',
    description: 'Returns comments for a specified negotiable quote.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      quoteId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.pipe(
      v.array(NegotiableQuoteDataCommentInterfaceSchema),
      v.description('An array of quote comments.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1NegotiableQuoteQuoteIdShippingMethod = os
  .route({
    method: 'PUT',
    path: '/V1/negotiableQuote/{quoteId}/shippingMethod',
    tags: ['negotiableQuote/{quoteId}/shippingMethod'],
    summary: 'negotiableQuote/{quoteId}/shippingMethod',
    description: 'Updates the shipping method on a negotiable quote.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      quoteId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      shippingMethod: v.pipe(v.string(), v.description('The shipping method code.')),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrderOrderIdInvoice = os
  .route({
    method: 'POST',
    path: '/V1/order/{orderId}/invoice',
    tags: ['order/{orderId}/invoice'],
    summary: 'order/{orderId}/invoice',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      orderId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      appendComment: v.optional(v.boolean()),
      arguments: v.optional(SalesDataInvoiceCreationArgumentsInterfaceSchema),
      capture: v.optional(v.boolean()),
      comment: v.optional(SalesDataInvoiceCommentCreationInterfaceSchema),
      items: v.optional(v.array(SalesDataInvoiceItemCreationInterfaceSchema)),
      notify: v.optional(v.boolean()),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrderOrderIdRefund = os
  .route({
    method: 'POST',
    path: '/V1/order/{orderId}/refund',
    tags: ['order/{orderId}/refund'],
    summary: 'order/{orderId}/refund',
    description: 'Create offline refund for order',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      orderId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      appendComment: v.optional(v.boolean()),
      arguments: v.optional(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
      comment: v.optional(SalesDataCreditmemoCommentCreationInterfaceSchema),
      items: v.optional(v.array(SalesDataCreditmemoItemCreationInterfaceSchema)),
      notify: v.optional(v.boolean()),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrderOrderIdShip = os
  .route({
    method: 'POST',
    path: '/V1/order/{orderId}/ship',
    tags: ['order/{orderId}/ship'],
    summary: 'order/{orderId}/ship',
    description: 'Creates new Shipment for given Order.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      orderId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      appendComment: v.optional(v.boolean()),
      arguments: v.optional(SalesDataShipmentCreationArgumentsInterfaceSchema),
      comment: v.optional(SalesDataShipmentCommentCreationInterfaceSchema),
      items: v.optional(v.array(SalesDataShipmentItemCreationInterfaceSchema)),
      notify: v.optional(v.boolean()),
      packages: v.optional(v.array(SalesDataShipmentPackageCreationInterfaceSchema)),
      tracks: v.optional(v.array(SalesDataShipmentTrackCreationInterfaceSchema)),
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of created Shipment.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Orders = os
  .route({
    method: 'GET',
    path: '/V1/orders',
    tags: ['orders'],
    summary: 'orders',
    description:
      'Lists orders that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#OrderRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SalesDataOrderSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Orders = os
  .route({
    method: 'POST',
    path: '/V1/orders/',
    tags: ['orders/'],
    summary: 'orders/',
    description: 'Performs persist operations for a specified order.',
    successDescription: '200 Success.',
  })
  .input(v.object({ entity: SalesDataOrderInterfaceSchema }))
  .output(SalesDataOrderInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrdersCreate = os
  .route({
    method: 'PUT',
    path: '/V1/orders/create',
    tags: ['orders/create'],
    summary: 'orders/create',
    description: 'Performs persist operations for a specified order.',
    successDescription: '200 Success.',
  })
  .input(v.object({ entity: SalesDataOrderInterfaceSchema }))
  .output(SalesDataOrderInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrdersItems = os
  .route({
    method: 'GET',
    path: '/V1/orders/items',
    tags: ['orders/items'],
    summary: 'orders/items',
    description:
      'Lists order items that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#OrderItemRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SalesDataOrderItemSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrdersItemsId = os
  .route({
    method: 'GET',
    path: '/V1/orders/items/{id}',
    tags: ['orders/items/{id}'],
    summary: 'orders/items/{id}',
    description: 'Loads a specified order item.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesDataOrderItemInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrdersId = os
  .route({
    method: 'GET',
    path: '/V1/orders/{id}',
    tags: ['orders/{id}'],
    summary: 'orders/{id}',
    description: 'Loads a specified order.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesDataOrderInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrdersIdCancel = os
  .route({
    method: 'POST',
    path: '/V1/orders/{id}/cancel',
    tags: ['orders/{id}/cancel'],
    summary: 'orders/{id}/cancel',
    description: 'Cancels a specified order.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrdersIdComments = os
  .route({
    method: 'GET',
    path: '/V1/orders/{id}/comments',
    tags: ['orders/{id}/comments'],
    summary: 'orders/{id}/comments',
    description: 'Lists comments for a specified order.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesDataOrderStatusHistorySearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrdersIdComments = os
  .route({
    method: 'POST',
    path: '/V1/orders/{id}/comments',
    tags: ['orders/{id}/comments'],
    summary: 'orders/{id}/comments',
    description: 'Adds a comment to a specified order.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      statusHistory: SalesDataOrderStatusHistoryInterfaceSchema,
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrdersIdEmails = os
  .route({
    method: 'POST',
    path: '/V1/orders/{id}/emails',
    tags: ['orders/{id}/emails'],
    summary: 'orders/{id}/emails',
    description: 'Emails a user a specified order.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrdersIdHold = os
  .route({
    method: 'POST',
    path: '/V1/orders/{id}/hold',
    tags: ['orders/{id}/hold'],
    summary: 'orders/{id}/hold',
    description: 'Holds a specified order.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrdersIdStatuses = os
  .route({
    method: 'GET',
    path: '/V1/orders/{id}/statuses',
    tags: ['orders/{id}/statuses'],
    summary: 'orders/{id}/statuses',
    description: 'Gets the status for a specified order.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('Order status.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrdersIdUnhold = os
  .route({
    method: 'POST',
    path: '/V1/orders/{id}/unhold',
    tags: ['orders/{id}/unhold'],
    summary: 'orders/{id}/unhold',
    description: 'Releases a specified order from hold status.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrdersParentId = os
  .route({
    method: 'PUT',
    path: '/V1/orders/{parent_id}',
    tags: ['orders/{parent_id}'],
    summary: 'orders/{parent_id}',
    description: 'Performs persist operations for a specified order address.',
    successDescription: '200 Success.',
  })
  .input(v.object({ parent_id: v.string(), entity: SalesDataOrderAddressInterfaceSchema }))
  .output(SalesDataOrderAddressInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Products = os
  .route({
    method: 'GET',
    path: '/V1/products',
    tags: ['products'],
    summary: 'products',
    description: 'Get product list',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CatalogDataProductSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Products = os
  .route({
    method: 'POST',
    path: '/V1/products',
    tags: ['products'],
    summary: 'products',
    description: 'Create product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({ product: CatalogDataProductInterfaceSchema, saveOptions: v.optional(v.boolean()) }),
  )
  .output(CatalogDataProductInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsRenderInfo = os
  .route({
    method: 'GET',
    path: '/V1/products-render-info',
    tags: ['products-render-info'],
    summary: 'products-render-info',
    description:
      'Collect and retrieve the list of product render info This info contains raw prices and formated prices, product name, stock status, store_id, etc',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      storeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      currencyCode: v.string(),
    }),
  )
  .output(CatalogDataProductRenderSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsAttributeSets = os
  .route({
    method: 'POST',
    path: '/V1/products/attribute-sets',
    tags: ['products/attribute-sets'],
    summary: 'products/attribute-sets',
    description: 'Create attribute set from data',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      attributeSet: EavDataAttributeSetInterfaceSchema,
      skeletonId: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(EavDataAttributeSetInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsAttributeSetsAttributes = os
  .route({
    method: 'POST',
    path: '/V1/products/attribute-sets/attributes',
    tags: ['products/attribute-sets/attributes'],
    summary: 'products/attribute-sets/attributes',
    description: 'Assign attribute to attribute set',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      attributeCode: v.string(),
      attributeGroupId: v.pipe(v.number(), v.integer()),
      attributeSetId: v.pipe(v.number(), v.integer()),
      sortOrder: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsAttributeSetsGroups = os
  .route({
    method: 'POST',
    path: '/V1/products/attribute-sets/groups',
    tags: ['products/attribute-sets/groups'],
    summary: 'products/attribute-sets/groups',
    description: 'Save attribute group',
    successDescription: '200 Success.',
  })
  .input(v.object({ group: EavDataAttributeGroupInterfaceSchema }))
  .output(EavDataAttributeGroupInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsAttributeSetsGroupsList = os
  .route({
    method: 'GET',
    path: '/V1/products/attribute-sets/groups/list',
    tags: ['products/attribute-sets/groups/list'],
    summary: 'products/attribute-sets/groups/list',
    description: 'Retrieve list of attribute groups',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(EavDataAttributeGroupSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsAttributeSetsGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/V1/products/attribute-sets/groups/{groupId}',
    tags: ['products/attribute-sets/groups/{groupId}'],
    summary: 'products/attribute-sets/groups/{groupId}',
    description: 'Remove attribute group by id',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsAttributeSetsSetsList = os
  .route({
    method: 'GET',
    path: '/V1/products/attribute-sets/sets/list',
    tags: ['products/attribute-sets/sets/list'],
    summary: 'products/attribute-sets/sets/list',
    description: 'Retrieve list of Attribute Sets',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(EavDataAttributeSetSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsAttributeSetsAttributeSetId = os
  .route({
    method: 'GET',
    path: '/V1/products/attribute-sets/{attributeSetId}',
    tags: ['products/attribute-sets/{attributeSetId}'],
    summary: 'products/attribute-sets/{attributeSetId}',
    description: 'Retrieve attribute set information based on given ID',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      attributeSetId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EavDataAttributeSetInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsAttributeSetsAttributeSetId = os
  .route({
    method: 'PUT',
    path: '/V1/products/attribute-sets/{attributeSetId}',
    tags: ['products/attribute-sets/{attributeSetId}'],
    summary: 'products/attribute-sets/{attributeSetId}',
    description: 'Save attribute set data',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeSetId: v.string(), attributeSet: EavDataAttributeSetInterfaceSchema }))
  .output(EavDataAttributeSetInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsAttributeSetsAttributeSetId = os
  .route({
    method: 'DELETE',
    path: '/V1/products/attribute-sets/{attributeSetId}',
    tags: ['products/attribute-sets/{attributeSetId}'],
    summary: 'products/attribute-sets/{attributeSetId}',
    description: 'Remove attribute set by given ID',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      attributeSetId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsAttributeSetsAttributeSetIdAttributes = os
  .route({
    method: 'GET',
    path: '/V1/products/attribute-sets/{attributeSetId}/attributes',
    tags: ['products/attribute-sets/{attributeSetId}/attributes'],
    summary: 'products/attribute-sets/{attributeSetId}/attributes',
    description: 'Retrieve related attributes based on given attribute set ID',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeSetId: v.string() }))
  .output(v.array(CatalogDataProductAttributeInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCode = os
  .route({
    method: 'DELETE',
    path: '/V1/products/attribute-sets/{attributeSetId}/attributes/{attributeCode}',
    tags: ['products/attribute-sets/{attributeSetId}/attributes/{attributeCode}'],
    summary: 'products/attribute-sets/{attributeSetId}/attributes/{attributeCode}',
    description: 'Remove attribute from attribute set',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeSetId: v.string(), attributeCode: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsAttributeSetsAttributeSetIdGroups = os
  .route({
    method: 'PUT',
    path: '/V1/products/attribute-sets/{attributeSetId}/groups',
    tags: ['products/attribute-sets/{attributeSetId}/groups'],
    summary: 'products/attribute-sets/{attributeSetId}/groups',
    description: 'Save attribute group',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeSetId: v.string(), group: EavDataAttributeGroupInterfaceSchema }))
  .output(EavDataAttributeGroupInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsAttributes = os
  .route({
    method: 'GET',
    path: '/V1/products/attributes',
    tags: ['products/attributes'],
    summary: 'products/attributes',
    description: 'Retrieve all attributes for entity type',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CatalogDataProductAttributeSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsAttributes = os
  .route({
    method: 'POST',
    path: '/V1/products/attributes',
    tags: ['products/attributes'],
    summary: 'products/attributes',
    description: 'Save attribute data',
    successDescription: '200 Success.',
  })
  .input(v.object({ attribute: CatalogDataProductAttributeInterfaceSchema }))
  .output(CatalogDataProductAttributeInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsAttributesTypes = os
  .route({
    method: 'GET',
    path: '/V1/products/attributes/types',
    tags: ['products/attributes/types'],
    summary: 'products/attributes/types',
    description: 'Retrieve list of product attribute types',
    successDescription: '200 Success.',
  })
  .output(v.array(CatalogDataProductAttributeTypeInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsAttributesAttributeCode = os
  .route({
    method: 'GET',
    path: '/V1/products/attributes/{attributeCode}',
    tags: ['products/attributes/{attributeCode}'],
    summary: 'products/attributes/{attributeCode}',
    description: 'Retrieve specific attribute',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeCode: v.string() }))
  .output(CatalogDataProductAttributeInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsAttributesAttributeCode = os
  .route({
    method: 'PUT',
    path: '/V1/products/attributes/{attributeCode}',
    tags: ['products/attributes/{attributeCode}'],
    summary: 'products/attributes/{attributeCode}',
    description: 'Save attribute data',
    successDescription: '200 Success.',
  })
  .input(
    v.object({ attributeCode: v.string(), attribute: CatalogDataProductAttributeInterfaceSchema }),
  )
  .output(CatalogDataProductAttributeInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsAttributesAttributeCode = os
  .route({
    method: 'DELETE',
    path: '/V1/products/attributes/{attributeCode}',
    tags: ['products/attributes/{attributeCode}'],
    summary: 'products/attributes/{attributeCode}',
    description: 'Delete Attribute by id',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeCode: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsAttributesAttributeCodeOptions = os
  .route({
    method: 'GET',
    path: '/V1/products/attributes/{attributeCode}/options',
    tags: ['products/attributes/{attributeCode}/options'],
    summary: 'products/attributes/{attributeCode}/options',
    description: 'Retrieve list of attribute options',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeCode: v.string() }))
  .output(v.array(EavDataAttributeOptionInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsAttributesAttributeCodeOptions = os
  .route({
    method: 'POST',
    path: '/V1/products/attributes/{attributeCode}/options',
    tags: ['products/attributes/{attributeCode}/options'],
    summary: 'products/attributes/{attributeCode}/options',
    description: 'Add option to attribute',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeCode: v.string(), option: EavDataAttributeOptionInterfaceSchema }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsAttributesAttributeCodeOptionsOptionId = os
  .route({
    method: 'DELETE',
    path: '/V1/products/attributes/{attributeCode}/options/{optionId}',
    tags: ['products/attributes/{attributeCode}/options/{optionId}'],
    summary: 'products/attributes/{attributeCode}/options/{optionId}',
    description: 'Delete option from attribute',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeCode: v.string(), optionId: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsBasePrices = os
  .route({
    method: 'POST',
    path: '/V1/products/base-prices',
    tags: ['products/base-prices'],
    summary: 'products/base-prices',
    description:
      'Add or update product prices. Input item should correspond \\Magento\\Catalog\\Api\\Data\\CostInterface. If any items will have invalid price, store id or sku, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
    successDescription: '200 Success.',
  })
  .input(v.object({ prices: v.array(CatalogDataBasePriceInterfaceSchema) }))
  .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsBasePricesInformation = os
  .route({
    method: 'POST',
    path: '/V1/products/base-prices-information',
    tags: ['products/base-prices-information'],
    summary: 'products/base-prices-information',
    description:
      'Return product prices. In case of at least one of skus is not found exception will be thrown.',
    successDescription: '200 Success.',
  })
  .input(v.object({ skus: v.array(v.string()) }))
  .output(v.array(CatalogDataBasePriceInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsCost = os
  .route({
    method: 'POST',
    path: '/V1/products/cost',
    tags: ['products/cost'],
    summary: 'products/cost',
    description:
      'Add or update product cost. Input item should correspond to \\Magento\\Catalog\\Api\\Data\\CostInterface. If any items will have invalid cost, store id or sku, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
    successDescription: '200 Success.',
  })
  .input(v.object({ prices: v.array(CatalogDataCostInterfaceSchema) }))
  .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsCostDelete = os
  .route({
    method: 'POST',
    path: '/V1/products/cost-delete',
    tags: ['products/cost-delete'],
    summary: 'products/cost-delete',
    description:
      'Delete product cost. In case of at least one of skus is not found exception will be thrown. If error occurred during the delete exception will be thrown.',
    successDescription: '200 Success.',
  })
  .input(v.object({ skus: v.array(v.string()) }))
  .output(v.pipe(v.boolean(), v.description('Will return True if deleted.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsCostInformation = os
  .route({
    method: 'POST',
    path: '/V1/products/cost-information',
    tags: ['products/cost-information'],
    summary: 'products/cost-information',
    description:
      'Return product prices. In case of at least one of skus is not found exception will be thrown.',
    successDescription: '200 Success.',
  })
  .input(v.object({ skus: v.array(v.string()) }))
  .output(v.array(CatalogDataCostInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsDownloadableLinksSamplesId = os
  .route({
    method: 'DELETE',
    path: '/V1/products/downloadable-links/samples/{id}',
    tags: ['products/downloadable-links/samples/{id}'],
    summary: 'products/downloadable-links/samples/{id}',
    description: 'Delete downloadable sample',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsDownloadableLinksId = os
  .route({
    method: 'DELETE',
    path: '/V1/products/downloadable-links/{id}',
    tags: ['products/downloadable-links/{id}'],
    summary: 'products/downloadable-links/{id}',
    description: 'Delete downloadable link',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsLinksTypes = os
  .route({
    method: 'GET',
    path: '/V1/products/links/types',
    tags: ['products/links/types'],
    summary: 'products/links/types',
    description: 'Retrieve information about available product link types',
    successDescription: '200 Success.',
  })
  .output(v.array(CatalogDataProductLinkTypeInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsLinksTypeAttributes = os
  .route({
    method: 'GET',
    path: '/V1/products/links/{type}/attributes',
    tags: ['products/links/{type}/attributes'],
    summary: 'products/links/{type}/attributes',
    description: 'Provide a list of the product link type attributes',
    successDescription: '200 Success.',
  })
  .input(v.object({ type: v.string() }))
  .output(v.array(CatalogDataProductLinkAttributeInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsMediaTypesAttributeSetName = os
  .route({
    method: 'GET',
    path: '/V1/products/media/types/{attributeSetName}',
    tags: ['products/media/types/{attributeSetName}'],
    summary: 'products/media/types/{attributeSetName}',
    description:
      'Retrieve the list of media attributes (fronted input type is media_image) assigned to the given attribute set.',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeSetName: v.string() }))
  .output(
    v.pipe(
      v.array(CatalogDataProductAttributeInterfaceSchema),
      v.description('list of media attributes'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsOptions = os
  .route({
    method: 'POST',
    path: '/V1/products/options',
    tags: ['products/options'],
    summary: 'products/options',
    description: 'Save Custom Option',
    successDescription: '200 Success.',
  })
  .input(v.object({ option: CatalogDataProductCustomOptionInterfaceSchema }))
  .output(CatalogDataProductCustomOptionInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsOptionsTypes = os
  .route({
    method: 'GET',
    path: '/V1/products/options/types',
    tags: ['products/options/types'],
    summary: 'products/options/types',
    description: 'Get custom option types',
    successDescription: '200 Success.',
  })
  .output(v.array(CatalogDataProductCustomOptionTypeInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsOptionsOptionId = os
  .route({
    method: 'PUT',
    path: '/V1/products/options/{optionId}',
    tags: ['products/options/{optionId}'],
    summary: 'products/options/{optionId}',
    description: 'Save Custom Option',
    successDescription: '200 Success.',
  })
  .input(v.object({ optionId: v.string(), option: CatalogDataProductCustomOptionInterfaceSchema }))
  .output(CatalogDataProductCustomOptionInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsSpecialPrice = os
  .route({
    method: 'POST',
    path: '/V1/products/special-price',
    tags: ['products/special-price'],
    summary: 'products/special-price',
    description:
      "Add or update product's special price. If any items will have invalid price, store id, sku or dates, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.",
    successDescription: '200 Success.',
  })
  .input(v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) }))
  .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsSpecialPriceDelete = os
  .route({
    method: 'POST',
    path: '/V1/products/special-price-delete',
    tags: ['products/special-price-delete'],
    summary: 'products/special-price-delete',
    description:
      "Delete product's special price. If any items will have invalid price, store id, sku or dates, they will be marked as failed and excluded from delete list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the delete exception will be thrown.",
    successDescription: '200 Success.',
  })
  .input(v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) }))
  .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsSpecialPriceInformation = os
  .route({
    method: 'POST',
    path: '/V1/products/special-price-information',
    tags: ['products/special-price-information'],
    summary: 'products/special-price-information',
    description:
      "Return product's special price. In case of at least one of skus is not found exception will be thrown.",
    successDescription: '200 Success.',
  })
  .input(v.object({ skus: v.array(v.string()) }))
  .output(v.array(CatalogDataSpecialPriceInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsTierPrices = os
  .route({
    method: 'POST',
    path: '/V1/products/tier-prices',
    tags: ['products/tier-prices'],
    summary: 'products/tier-prices',
    description:
      'Add or update product prices. If any items will have invalid price, price type, website id, sku, customer group or quantity, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
    successDescription: '200 Success.',
  })
  .input(v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }))
  .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsTierPrices = os
  .route({
    method: 'PUT',
    path: '/V1/products/tier-prices',
    tags: ['products/tier-prices'],
    summary: 'products/tier-prices',
    description:
      'Remove existing tier prices and replace them with the new ones. If any items will have invalid price, price type, website id, sku, customer group or quantity, they will be marked as failed and excluded from replace list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
    successDescription: '200 Success.',
  })
  .input(v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }))
  .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsTierPricesDelete = os
  .route({
    method: 'POST',
    path: '/V1/products/tier-prices-delete',
    tags: ['products/tier-prices-delete'],
    summary: 'products/tier-prices-delete',
    description:
      'Delete product tier prices. If any items will have invalid price, price type, website id, sku, customer group or quantity, they will be marked as failed and excluded from delete list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
    successDescription: '200 Success.',
  })
  .input(v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }))
  .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsTierPricesInformation = os
  .route({
    method: 'POST',
    path: '/V1/products/tier-prices-information',
    tags: ['products/tier-prices-information'],
    summary: 'products/tier-prices-information',
    description:
      'Return product prices. In case of at least one of skus is not found exception will be thrown.',
    successDescription: '200 Success.',
  })
  .input(v.object({ skus: v.array(v.string()) }))
  .output(v.array(CatalogDataTierPriceInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsTypes = os
  .route({
    method: 'GET',
    path: '/V1/products/types',
    tags: ['products/types'],
    summary: 'products/types',
    description: 'Retrieve available product types',
    successDescription: '200 Success.',
  })
  .output(v.array(CatalogDataProductTypeInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsProductSkuStockItemsItemId = os
  .route({
    method: 'PUT',
    path: '/V1/products/{productSku}/stockItems/{itemId}',
    tags: ['products/{productSku}/stockItems/{itemId}'],
    summary: 'products/{productSku}/stockItems/{itemId}',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      productSku: v.string(),
      itemId: v.string(),
      stockItem: CatalogInventoryDataStockItemInterfaceSchema,
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsSku = os
  .route({
    method: 'GET',
    path: '/V1/products/{sku}',
    tags: ['products/{sku}'],
    summary: 'products/{sku}',
    description: 'Get info about product by product SKU',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      editMode: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      storeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      forceReload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(CatalogDataProductInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsSku = os
  .route({
    method: 'PUT',
    path: '/V1/products/{sku}',
    tags: ['products/{sku}'],
    summary: 'products/{sku}',
    description: 'Create product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      product: CatalogDataProductInterfaceSchema,
      saveOptions: v.optional(v.boolean()),
    }),
  )
  .output(CatalogDataProductInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsSku = os
  .route({
    method: 'DELETE',
    path: '/V1/products/{sku}',
    tags: ['products/{sku}'],
    summary: 'products/{sku}',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string() }))
  .output(v.pipe(v.boolean(), v.description('Will returned True if deleted')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsSkuDownloadableLinks = os
  .route({
    method: 'GET',
    path: '/V1/products/{sku}/downloadable-links',
    tags: ['products/{sku}/downloadable-links'],
    summary: 'products/{sku}/downloadable-links',
    description: 'List of links with associated samples',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string() }))
  .output(v.array(DownloadableDataLinkInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsSkuDownloadableLinks = os
  .route({
    method: 'POST',
    path: '/V1/products/{sku}/downloadable-links',
    tags: ['products/{sku}/downloadable-links'],
    summary: 'products/{sku}/downloadable-links',
    description:
      'Update downloadable link of the given product (link type and its resources cannot be changed)',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      isGlobalScopeContent: v.optional(v.boolean()),
      link: DownloadableDataLinkInterfaceSchema,
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsSkuDownloadableLinksSamples = os
  .route({
    method: 'GET',
    path: '/V1/products/{sku}/downloadable-links/samples',
    tags: ['products/{sku}/downloadable-links/samples'],
    summary: 'products/{sku}/downloadable-links/samples',
    description: 'List of samples for downloadable product',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string() }))
  .output(v.array(DownloadableDataSampleInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsSkuDownloadableLinksSamples = os
  .route({
    method: 'POST',
    path: '/V1/products/{sku}/downloadable-links/samples',
    tags: ['products/{sku}/downloadable-links/samples'],
    summary: 'products/{sku}/downloadable-links/samples',
    description: 'Update downloadable sample of the given product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      isGlobalScopeContent: v.optional(v.boolean()),
      sample: DownloadableDataSampleInterfaceSchema,
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsSkuDownloadableLinksSamplesId = os
  .route({
    method: 'PUT',
    path: '/V1/products/{sku}/downloadable-links/samples/{id}',
    tags: ['products/{sku}/downloadable-links/samples/{id}'],
    summary: 'products/{sku}/downloadable-links/samples/{id}',
    description: 'Update downloadable sample of the given product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      id: v.string(),
      isGlobalScopeContent: v.optional(v.boolean()),
      sample: DownloadableDataSampleInterfaceSchema,
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsSkuDownloadableLinksId = os
  .route({
    method: 'PUT',
    path: '/V1/products/{sku}/downloadable-links/{id}',
    tags: ['products/{sku}/downloadable-links/{id}'],
    summary: 'products/{sku}/downloadable-links/{id}',
    description:
      'Update downloadable link of the given product (link type and its resources cannot be changed)',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      id: v.string(),
      isGlobalScopeContent: v.optional(v.boolean()),
      link: DownloadableDataLinkInterfaceSchema,
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsSkuGroupPricesCustomerGroupIdTiers = os
  .route({
    method: 'GET',
    path: '/V1/products/{sku}/group-prices/{customerGroupId}/tiers',
    tags: ['products/{sku}/group-prices/{customerGroupId}/tiers'],
    summary: 'products/{sku}/group-prices/{customerGroupId}/tiers',
    description: 'Get tier price of product',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string(), customerGroupId: v.string() }))
  .output(v.array(CatalogDataProductTierPriceInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQty = os
  .route({
    method: 'DELETE',
    path: '/V1/products/{sku}/group-prices/{customerGroupId}/tiers/{qty}',
    tags: ['products/{sku}/group-prices/{customerGroupId}/tiers/{qty}'],
    summary: 'products/{sku}/group-prices/{customerGroupId}/tiers/{qty}',
    description: 'Remove tier price from product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      customerGroupId: v.string(),
      qty: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePrice = os
  .route({
    method: 'POST',
    path: '/V1/products/{sku}/group-prices/{customerGroupId}/tiers/{qty}/price/{price}',
    tags: ['products/{sku}/group-prices/{customerGroupId}/tiers/{qty}/price/{price}'],
    summary: 'products/{sku}/group-prices/{customerGroupId}/tiers/{qty}/price/{price}',
    description: 'Create tier price for product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      customerGroupId: v.string(),
      price: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      qty: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsSkuLinks = os
  .route({
    method: 'POST',
    path: '/V1/products/{sku}/links',
    tags: ['products/{sku}/links'],
    summary: 'products/{sku}/links',
    description: 'Assign a product link to another product',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string(), items: v.array(CatalogDataProductLinkInterfaceSchema) }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsSkuLinks = os
  .route({
    method: 'PUT',
    path: '/V1/products/{sku}/links',
    tags: ['products/{sku}/links'],
    summary: 'products/{sku}/links',
    description: 'Save product link',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string(), entity: CatalogDataProductLinkInterfaceSchema }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsSkuLinksType = os
  .route({
    method: 'GET',
    path: '/V1/products/{sku}/links/{type}',
    tags: ['products/{sku}/links/{type}'],
    summary: 'products/{sku}/links/{type}',
    description: 'Provide the list of links for a specific product',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string(), type: v.string() }))
  .output(v.array(CatalogDataProductLinkInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsSkuLinksTypeLinkedProductSku = os
  .route({
    method: 'DELETE',
    path: '/V1/products/{sku}/links/{type}/{linkedProductSku}',
    tags: ['products/{sku}/links/{type}/{linkedProductSku}'],
    summary: 'products/{sku}/links/{type}/{linkedProductSku}',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string(), type: v.string(), linkedProductSku: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsSkuMedia = os
  .route({
    method: 'GET',
    path: '/V1/products/{sku}/media',
    tags: ['products/{sku}/media'],
    summary: 'products/{sku}/media',
    description: 'Retrieve the list of gallery entries associated with given product',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string() }))
  .output(v.array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsSkuMedia = os
  .route({
    method: 'POST',
    path: '/V1/products/{sku}/media',
    tags: ['products/{sku}/media'],
    summary: 'products/{sku}/media',
    description: 'Create new gallery entry',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('gallery entry ID')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsSkuMediaEntryId = os
  .route({
    method: 'GET',
    path: '/V1/products/{sku}/media/{entryId}',
    tags: ['products/{sku}/media/{entryId}'],
    summary: 'products/{sku}/media/{entryId}',
    description: 'Return information about gallery entry',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      entryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsSkuMediaEntryId = os
  .route({
    method: 'PUT',
    path: '/V1/products/{sku}/media/{entryId}',
    tags: ['products/{sku}/media/{entryId}'],
    summary: 'products/{sku}/media/{entryId}',
    description: 'Update gallery entry',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      entryId: v.string(),
      entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsSkuMediaEntryId = os
  .route({
    method: 'DELETE',
    path: '/V1/products/{sku}/media/{entryId}',
    tags: ['products/{sku}/media/{entryId}'],
    summary: 'products/{sku}/media/{entryId}',
    description: 'Remove gallery entry',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      entryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsSkuOptions = os
  .route({
    method: 'GET',
    path: '/V1/products/{sku}/options',
    tags: ['products/{sku}/options'],
    summary: 'products/{sku}/options',
    description: 'Get the list of custom options for a specific product',
    successDescription: '200 Success.',
  })
  .input(v.object({ sku: v.string() }))
  .output(v.array(CatalogDataProductCustomOptionInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsSkuOptionsOptionId = os
  .route({
    method: 'GET',
    path: '/V1/products/{sku}/options/{optionId}',
    tags: ['products/{sku}/options/{optionId}'],
    summary: 'products/{sku}/options/{optionId}',
    description: 'Get custom option for a specific product',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      optionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CatalogDataProductCustomOptionInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsSkuOptionsOptionId = os
  .route({
    method: 'DELETE',
    path: '/V1/products/{sku}/options/{optionId}',
    tags: ['products/{sku}/options/{optionId}'],
    summary: 'products/{sku}/options/{optionId}',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      optionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsSkuWebsites = os
  .route({
    method: 'POST',
    path: '/V1/products/{sku}/websites',
    tags: ['products/{sku}/websites'],
    summary: 'products/{sku}/websites',
    description: 'Assign a product to the website',
    successDescription: '200 Success.',
  })
  .input(
    v.object({ sku: v.string(), productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
  )
  .output(
    v.pipe(
      v.boolean(),
      v.description('will returned True if website successfully assigned to product'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProductsSkuWebsites = os
  .route({
    method: 'PUT',
    path: '/V1/products/{sku}/websites',
    tags: ['products/{sku}/websites'],
    summary: 'products/{sku}/websites',
    description: 'Assign a product to the website',
    successDescription: '200 Success.',
  })
  .input(
    v.object({ sku: v.string(), productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
  )
  .output(
    v.pipe(
      v.boolean(),
      v.description('will returned True if website successfully assigned to product'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsSkuWebsitesWebsiteId = os
  .route({
    method: 'DELETE',
    path: '/V1/products/{sku}/websites/{websiteId}',
    tags: ['products/{sku}/websites/{websiteId}'],
    summary: 'products/{sku}/websites/{websiteId}',
    description: 'Remove the website assignment from the product by product sku',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sku: v.string(),
      websiteId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.pipe(
      v.boolean(),
      v.description('will returned True if website successfully unassigned from product'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RequisitionLists = os
  .route({
    method: 'POST',
    path: '/V1/requisition_lists',
    tags: ['requisition_lists'],
    summary: 'requisition_lists',
    description: 'Save Requisition List',
    successDescription: '200 Success.',
  })
  .input(v.object({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }))
  .output(RequisitionListDataRequisitionListInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Returns = os
  .route({
    method: 'GET',
    path: '/V1/returns',
    tags: ['returns'],
    summary: 'returns',
    description: 'Return list of rma data objects based on search criteria',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(RmaDataRmaSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Returns = os
  .route({
    method: 'POST',
    path: '/V1/returns',
    tags: ['returns'],
    summary: 'returns',
    description: 'Save RMA',
    successDescription: '200 Success.',
  })
  .input(v.object({ rmaDataObject: RmaDataRmaInterfaceSchema }))
  .output(RmaDataRmaInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReturnsId = os
  .route({
    method: 'GET',
    path: '/V1/returns/{id}',
    tags: ['returns/{id}'],
    summary: 'returns/{id}',
    description: 'Return data object for specified RMA id',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RmaDataRmaInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ReturnsId = os
  .route({
    method: 'PUT',
    path: '/V1/returns/{id}',
    tags: ['returns/{id}'],
    summary: 'returns/{id}',
    description: 'Save RMA',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), rmaDataObject: RmaDataRmaInterfaceSchema }))
  .output(RmaDataRmaInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ReturnsId = os
  .route({
    method: 'DELETE',
    path: '/V1/returns/{id}',
    tags: ['returns/{id}'],
    summary: 'returns/{id}',
    description: 'Delete RMA',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), rmaDataObject: RmaDataRmaInterfaceSchema }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReturnsIdComments = os
  .route({
    method: 'GET',
    path: '/V1/returns/{id}/comments',
    tags: ['returns/{id}/comments'],
    summary: 'returns/{id}/comments',
    description: 'Comments list',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RmaDataCommentSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ReturnsIdComments = os
  .route({
    method: 'POST',
    path: '/V1/returns/{id}/comments',
    tags: ['returns/{id}/comments'],
    summary: 'returns/{id}/comments',
    description: 'Add comment',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), data: RmaDataCommentInterfaceSchema }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReturnsIdLabels = os
  .route({
    method: 'GET',
    path: '/V1/returns/{id}/labels',
    tags: ['returns/{id}/labels'],
    summary: 'returns/{id}/labels',
    description: 'Get shipping label int the PDF format',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReturnsIdTrackingNumbers = os
  .route({
    method: 'GET',
    path: '/V1/returns/{id}/tracking-numbers',
    tags: ['returns/{id}/tracking-numbers'],
    summary: 'returns/{id}/tracking-numbers',
    description: 'Get track list',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RmaDataTrackSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ReturnsIdTrackingNumbers = os
  .route({
    method: 'POST',
    path: '/V1/returns/{id}/tracking-numbers',
    tags: ['returns/{id}/tracking-numbers'],
    summary: 'returns/{id}/tracking-numbers',
    description: 'Add track',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      track: RmaDataTrackInterfaceSchema,
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ReturnsIdTrackingNumbersTrackId = os
  .route({
    method: 'DELETE',
    path: '/V1/returns/{id}/tracking-numbers/{trackId}',
    tags: ['returns/{id}/tracking-numbers/{trackId}'],
    summary: 'returns/{id}/tracking-numbers/{trackId}',
    description: 'Remove track by id',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      trackId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReturnsAttributeMetadata = os
  .route({
    method: 'GET',
    path: '/V1/returnsAttributeMetadata',
    tags: ['returnsAttributeMetadata'],
    summary: 'returnsAttributeMetadata',
    description: 'Get all attribute metadata.',
    successDescription: '200 Success.',
  })
  .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReturnsAttributeMetadataCustom = os
  .route({
    method: 'GET',
    path: '/V1/returnsAttributeMetadata/custom',
    tags: ['returnsAttributeMetadata/custom'],
    summary: 'returnsAttributeMetadata/custom',
    description: "Get custom attribute metadata for the given Data object's attribute set",
    successDescription: '200 Success.',
  })
  .input(v.object({ dataObjectClassName: v.optional(v.string()) }))
  .output(v.array(FrameworkMetadataObjectInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReturnsAttributeMetadataFormFormCode = os
  .route({
    method: 'GET',
    path: '/V1/returnsAttributeMetadata/form/{formCode}',
    tags: ['returnsAttributeMetadata/form/{formCode}'],
    summary: 'returnsAttributeMetadata/form/{formCode}',
    description: 'Retrieve all attributes filtered by form code',
    successDescription: '200 Success.',
  })
  .input(v.object({ formCode: v.string() }))
  .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReturnsAttributeMetadataAttributeCode = os
  .route({
    method: 'GET',
    path: '/V1/returnsAttributeMetadata/{attributeCode}',
    tags: ['returnsAttributeMetadata/{attributeCode}'],
    summary: 'returnsAttributeMetadata/{attributeCode}',
    description: 'Retrieve attribute metadata.',
    successDescription: '200 Success.',
  })
  .input(v.object({ attributeCode: v.string() }))
  .output(CustomerDataAttributeMetadataInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RewardMineUseReward = os
  .route({
    method: 'POST',
    path: '/V1/reward/mine/use-reward',
    tags: ['reward/mine/use-reward'],
    summary: 'reward/mine/use-reward',
    description: 'Set reward points to quote',
    successDescription: '200 Success.',
  })
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SalesRules = os
  .route({
    method: 'POST',
    path: '/V1/salesRules',
    tags: ['salesRules'],
    summary: 'salesRules',
    description: 'Save sales rule.',
    successDescription: '200 Success.',
  })
  .input(v.object({ rule: SalesRuleDataRuleInterfaceSchema }))
  .output(SalesRuleDataRuleInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesRulesSearch = os
  .route({
    method: 'GET',
    path: '/V1/salesRules/search',
    tags: ['salesRules/search'],
    summary: 'salesRules/search',
    description:
      'Retrieve sales rules that match te specified criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#RuleRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SalesRuleDataRuleSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SalesRulesRuleId = os
  .route({
    method: 'GET',
    path: '/V1/salesRules/{ruleId}',
    tags: ['salesRules/{ruleId}'],
    summary: 'salesRules/{ruleId}',
    description: 'Get rule by ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      ruleId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesRuleDataRuleInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SalesRulesRuleId = os
  .route({
    method: 'PUT',
    path: '/V1/salesRules/{ruleId}',
    tags: ['salesRules/{ruleId}'],
    summary: 'salesRules/{ruleId}',
    description: 'Save sales rule.',
    successDescription: '200 Success.',
  })
  .input(v.object({ ruleId: v.string(), rule: SalesRuleDataRuleInterfaceSchema }))
  .output(SalesRuleDataRuleInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SalesRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/V1/salesRules/{ruleId}',
    tags: ['salesRules/{ruleId}'],
    summary: 'salesRules/{ruleId}',
    description: 'Delete rule by ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      ruleId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Search = os
  .route({
    method: 'GET',
    path: '/V1/search',
    tags: ['search'],
    summary: 'search',
    description: 'Make Full Text Search and return found Documents',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[requestName]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(FrameworkSearchSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SharedCatalog = os
  .route({
    method: 'POST',
    path: '/V1/sharedCatalog',
    tags: ['sharedCatalog'],
    summary: 'sharedCatalog',
    description: 'Create or update Shared Catalog service.',
    successDescription: '200 Success.',
  })
  .input(v.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }))
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SharedCatalog = os
  .route({
    method: 'GET',
    path: '/V1/sharedCatalog/',
    tags: ['sharedCatalog/'],
    summary: 'sharedCatalog/',
    description: 'Return the list of shared catalogs and basic properties for each catalog.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SharedCatalogDataSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SharedCatalogId = os
  .route({
    method: 'PUT',
    path: '/V1/sharedCatalog/{id}',
    tags: ['sharedCatalog/{id}'],
    summary: 'sharedCatalog/{id}',
    description: 'Create or update Shared Catalog service.',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }))
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SharedCatalogIdAssignCategories = os
  .route({
    method: 'POST',
    path: '/V1/sharedCatalog/{id}/assignCategories',
    tags: ['sharedCatalog/{id}/assignCategories'],
    summary: 'sharedCatalog/{id}/assignCategories',
    description: 'Add categories into the shared catalog.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      categories: v.array(CatalogDataCategoryInterfaceSchema),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SharedCatalogIdAssignProducts = os
  .route({
    method: 'POST',
    path: '/V1/sharedCatalog/{id}/assignProducts',
    tags: ['sharedCatalog/{id}/assignProducts'],
    summary: 'sharedCatalog/{id}/assignProducts',
    description: 'Add products into the shared catalog.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      products: v.array(CatalogDataProductInterfaceSchema),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SharedCatalogIdCategories = os
  .route({
    method: 'GET',
    path: '/V1/sharedCatalog/{id}/categories',
    tags: ['sharedCatalog/{id}/categories'],
    summary: 'sharedCatalog/{id}/categories',
    description: 'Return the list of categories in the selected shared catalog.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SharedCatalogIdProducts = os
  .route({
    method: 'GET',
    path: '/V1/sharedCatalog/{id}/products',
    tags: ['sharedCatalog/{id}/products'],
    summary: 'sharedCatalog/{id}/products',
    description: 'Return the list of product SKUs in the selected shared catalog.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SharedCatalogIdUnassignCategories = os
  .route({
    method: 'POST',
    path: '/V1/sharedCatalog/{id}/unassignCategories',
    tags: ['sharedCatalog/{id}/unassignCategories'],
    summary: 'sharedCatalog/{id}/unassignCategories',
    description: 'Remove the specified categories from the shared catalog.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      categories: v.array(CatalogDataCategoryInterfaceSchema),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SharedCatalogIdUnassignProducts = os
  .route({
    method: 'POST',
    path: '/V1/sharedCatalog/{id}/unassignProducts',
    tags: ['sharedCatalog/{id}/unassignProducts'],
    summary: 'sharedCatalog/{id}/unassignProducts',
    description: 'Remove the specified products from the shared catalog.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      products: v.array(CatalogDataProductInterfaceSchema),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SharedCatalogSharedCatalogId = os
  .route({
    method: 'GET',
    path: '/V1/sharedCatalog/{sharedCatalogId}',
    tags: ['sharedCatalog/{sharedCatalogId}'],
    summary: 'sharedCatalog/{sharedCatalogId}',
    description:
      'Return the following properties for the selected shared catalog: ID, Store Group ID, Name, Type, Description, Customer Group, Tax Class.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sharedCatalogId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SharedCatalogDataSharedCatalogInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SharedCatalogSharedCatalogId = os
  .route({
    method: 'DELETE',
    path: '/V1/sharedCatalog/{sharedCatalogId}',
    tags: ['sharedCatalog/{sharedCatalogId}'],
    summary: 'sharedCatalog/{sharedCatalogId}',
    description: 'Delete a shared catalog by ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sharedCatalogId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('true on success')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SharedCatalogSharedCatalogIdAssignCompanies = os
  .route({
    method: 'POST',
    path: '/V1/sharedCatalog/{sharedCatalogId}/assignCompanies',
    tags: ['sharedCatalog/{sharedCatalogId}/assignCompanies'],
    summary: 'sharedCatalog/{sharedCatalogId}/assignCompanies',
    description: 'Assign companies to a shared catalog.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sharedCatalogId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      companies: v.array(CompanyDataCompanyInterfaceSchema),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SharedCatalogSharedCatalogIdCompanies = os
  .route({
    method: 'GET',
    path: '/V1/sharedCatalog/{sharedCatalogId}/companies',
    tags: ['sharedCatalog/{sharedCatalogId}/companies'],
    summary: 'sharedCatalog/{sharedCatalogId}/companies',
    description:
      'Return the list of company IDs for the companies assigned to the selected catalog.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sharedCatalogId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SharedCatalogSharedCatalogIdUnassignCompanies = os
  .route({
    method: 'POST',
    path: '/V1/sharedCatalog/{sharedCatalogId}/unassignCompanies',
    tags: ['sharedCatalog/{sharedCatalogId}/unassignCompanies'],
    summary: 'sharedCatalog/{sharedCatalogId}/unassignCompanies',
    description: 'Unassign companies from a shared catalog.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      sharedCatalogId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      companies: v.array(CompanyDataCompanyInterfaceSchema),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Shipment = os
  .route({
    method: 'POST',
    path: '/V1/shipment/',
    tags: ['shipment/'],
    summary: 'shipment/',
    description: 'Performs persist operations for a specified shipment.',
    successDescription: '200 Success.',
  })
  .input(v.object({ entity: SalesDataShipmentInterfaceSchema }))
  .output(SalesDataShipmentInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ShipmentTrack = os
  .route({
    method: 'POST',
    path: '/V1/shipment/track',
    tags: ['shipment/track'],
    summary: 'shipment/track',
    description: 'Performs persist operations for a specified shipment track.',
    successDescription: '200 Success.',
  })
  .input(v.object({ entity: SalesDataShipmentTrackInterfaceSchema }))
  .output(SalesDataShipmentTrackInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ShipmentTrackId = os
  .route({
    method: 'DELETE',
    path: '/V1/shipment/track/{id}',
    tags: ['shipment/track/{id}'],
    summary: 'shipment/track/{id}',
    description: 'Deletes a specified shipment track by ID.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShipmentId = os
  .route({
    method: 'GET',
    path: '/V1/shipment/{id}',
    tags: ['shipment/{id}'],
    summary: 'shipment/{id}',
    description: 'Loads a specified shipment.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesDataShipmentInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShipmentIdComments = os
  .route({
    method: 'GET',
    path: '/V1/shipment/{id}/comments',
    tags: ['shipment/{id}/comments'],
    summary: 'shipment/{id}/comments',
    description: 'Lists comments for a specified shipment.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesDataShipmentCommentSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ShipmentIdComments = os
  .route({
    method: 'POST',
    path: '/V1/shipment/{id}/comments',
    tags: ['shipment/{id}/comments'],
    summary: 'shipment/{id}/comments',
    description: 'Performs persist operations for a specified shipment comment.',
    successDescription: '200 Success.',
  })
  .input(v.object({ id: v.string(), entity: SalesDataShipmentCommentInterfaceSchema }))
  .output(SalesDataShipmentCommentInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ShipmentIdEmails = os
  .route({
    method: 'POST',
    path: '/V1/shipment/{id}/emails',
    tags: ['shipment/{id}/emails'],
    summary: 'shipment/{id}/emails',
    description: 'Emails user a specified shipment.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShipmentIdLabel = os
  .route({
    method: 'GET',
    path: '/V1/shipment/{id}/label',
    tags: ['shipment/{id}/label'],
    summary: 'shipment/{id}/label',
    description: 'Gets a specified shipment label.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('Shipment label.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Shipments = os
  .route({
    method: 'GET',
    path: '/V1/shipments',
    tags: ['shipments'],
    summary: 'shipments',
    description:
      'Lists shipments that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#ShipmentRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SalesDataShipmentSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StockItemsLowStock = os
  .route({
    method: 'GET',
    path: '/V1/stockItems/lowStock/',
    tags: ['stockItems/lowStock/'],
    summary: 'stockItems/lowStock/',
    description: "Retrieves a list of SKU's with low inventory qty",
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      scopeId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      qty: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      currentPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CatalogInventoryDataStockItemCollectionInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StockItemsProductSku = os
  .route({
    method: 'GET',
    path: '/V1/stockItems/{productSku}',
    tags: ['stockItems/{productSku}'],
    summary: 'stockItems/{productSku}',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      productSku: v.string(),
      scopeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CatalogInventoryDataStockItemInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StockStatusesProductSku = os
  .route({
    method: 'GET',
    path: '/V1/stockStatuses/{productSku}',
    tags: ['stockStatuses/{productSku}'],
    summary: 'stockStatuses/{productSku}',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      productSku: v.string(),
      scopeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CatalogInventoryDataStockStatusInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StoreStoreConfigs = os
  .route({
    method: 'GET',
    path: '/V1/store/storeConfigs',
    tags: ['store/storeConfigs'],
    summary: 'store/storeConfigs',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      storeCodes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(StoreDataStoreConfigInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StoreStoreGroups = os
  .route({
    method: 'GET',
    path: '/V1/store/storeGroups',
    tags: ['store/storeGroups'],
    summary: 'store/storeGroups',
    description: 'Retrieve list of all groups',
    successDescription: '200 Success.',
  })
  .output(v.array(StoreDataGroupInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StoreStoreViews = os
  .route({
    method: 'GET',
    path: '/V1/store/storeViews',
    tags: ['store/storeViews'],
    summary: 'store/storeViews',
    description: 'Retrieve list of all stores',
    successDescription: '200 Success.',
  })
  .output(v.array(StoreDataStoreInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StoreWebsites = os
  .route({
    method: 'GET',
    path: '/V1/store/websites',
    tags: ['store/websites'],
    summary: 'store/websites',
    description: 'Retrieve list of all websites',
    successDescription: '200 Success.',
  })
  .output(v.array(StoreDataWebsiteInterfaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TaxClasses = os
  .route({
    method: 'POST',
    path: '/V1/taxClasses',
    tags: ['taxClasses'],
    summary: 'taxClasses',
    description: 'Create a Tax Class',
    successDescription: '200 Success.',
  })
  .input(v.object({ taxClass: TaxDataTaxClassInterfaceSchema }))
  .output(v.pipe(v.string(), v.description('id for the newly created Tax class')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxClassesSearch = os
  .route({
    method: 'GET',
    path: '/V1/taxClasses/search',
    tags: ['taxClasses/search'],
    summary: 'taxClasses/search',
    description:
      'Retrieve tax classes which match a specific criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#TaxClassRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(TaxDataTaxClassSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TaxClassesClassId = os
  .route({
    method: 'PUT',
    path: '/V1/taxClasses/{classId}',
    tags: ['taxClasses/{classId}'],
    summary: 'taxClasses/{classId}',
    description: 'Create a Tax Class',
    successDescription: '200 Success.',
  })
  .input(v.object({ classId: v.string(), taxClass: TaxDataTaxClassInterfaceSchema }))
  .output(v.pipe(v.string(), v.description('id for the newly created Tax class')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxClassesTaxClassId = os
  .route({
    method: 'GET',
    path: '/V1/taxClasses/{taxClassId}',
    tags: ['taxClasses/{taxClassId}'],
    summary: 'taxClasses/{taxClassId}',
    description: 'Get a tax class with the given tax class id.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      taxClassId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(TaxDataTaxClassInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TaxClassesTaxClassId = os
  .route({
    method: 'DELETE',
    path: '/V1/taxClasses/{taxClassId}',
    tags: ['taxClasses/{taxClassId}'],
    summary: 'taxClasses/{taxClassId}',
    description: 'Delete a tax class with the given tax class id.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      taxClassId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.boolean(), v.description('True if the tax class was deleted, false otherwise')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TaxRates = os
  .route({
    method: 'POST',
    path: '/V1/taxRates',
    tags: ['taxRates'],
    summary: 'taxRates',
    description: 'Create or update tax rate',
    successDescription: '200 Success.',
  })
  .input(v.object({ taxRate: TaxDataTaxRateInterfaceSchema }))
  .output(TaxDataTaxRateInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TaxRates = os
  .route({
    method: 'PUT',
    path: '/V1/taxRates',
    tags: ['taxRates'],
    summary: 'taxRates',
    description: 'Create or update tax rate',
    successDescription: '200 Success.',
  })
  .input(v.object({ taxRate: TaxDataTaxRateInterfaceSchema }))
  .output(TaxDataTaxRateInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxRatesSearch = os
  .route({
    method: 'GET',
    path: '/V1/taxRates/search',
    tags: ['taxRates/search'],
    summary: 'taxRates/search',
    description:
      'Search TaxRates This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#TaxRateRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(TaxDataTaxRateSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxRatesRateId = os
  .route({
    method: 'GET',
    path: '/V1/taxRates/{rateId}',
    tags: ['taxRates/{rateId}'],
    summary: 'taxRates/{rateId}',
    description: 'Get tax rate',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      rateId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(TaxDataTaxRateInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TaxRatesRateId = os
  .route({
    method: 'DELETE',
    path: '/V1/taxRates/{rateId}',
    tags: ['taxRates/{rateId}'],
    summary: 'taxRates/{rateId}',
    description: 'Delete tax rate',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      rateId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TaxRules = os
  .route({
    method: 'POST',
    path: '/V1/taxRules',
    tags: ['taxRules'],
    summary: 'taxRules',
    description: 'Save TaxRule',
    successDescription: '200 Success.',
  })
  .input(v.object({ rule: TaxDataTaxRuleInterfaceSchema }))
  .output(TaxDataTaxRuleInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TaxRules = os
  .route({
    method: 'PUT',
    path: '/V1/taxRules',
    tags: ['taxRules'],
    summary: 'taxRules',
    description: 'Save TaxRule',
    successDescription: '200 Success.',
  })
  .input(v.object({ rule: TaxDataTaxRuleInterfaceSchema }))
  .output(TaxDataTaxRuleInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxRulesSearch = os
  .route({
    method: 'GET',
    path: '/V1/taxRules/search',
    tags: ['taxRules/search'],
    summary: 'taxRules/search',
    description:
      'Search TaxRules This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#TaxRuleRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(TaxDataTaxRuleSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxRulesRuleId = os
  .route({
    method: 'GET',
    path: '/V1/taxRules/{ruleId}',
    tags: ['taxRules/{ruleId}'],
    summary: 'taxRules/{ruleId}',
    description: 'Get TaxRule',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      ruleId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(TaxDataTaxRuleInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TaxRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/V1/taxRules/{ruleId}',
    tags: ['taxRules/{ruleId}'],
    summary: 'taxRules/{ruleId}',
    description: 'Delete TaxRule',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      ruleId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Team = os
  .route({
    method: 'GET',
    path: '/V1/team/',
    tags: ['team/'],
    summary: 'team/',
    description:
      'Returns the list of teams for the specified search criteria (team name or description).',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CompanyDataTeamSearchResultsInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TeamCompanyId = os
  .route({
    method: 'POST',
    path: '/V1/team/{companyId}',
    tags: ['team/{companyId}'],
    summary: 'team/{companyId}',
    description: 'Create a team in the company structure.',
    successStatus: 201,
  })
  .input(
    v.object({
      companyId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      team: CompanyDataTeamInterfaceSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TeamTeamId = os
  .route({
    method: 'GET',
    path: '/V1/team/{teamId}',
    tags: ['team/{teamId}'],
    summary: 'team/{teamId}',
    description: 'Returns data for a team in the company, by entity id.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      teamId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(CompanyDataTeamInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TeamTeamId = os
  .route({
    method: 'PUT',
    path: '/V1/team/{teamId}',
    tags: ['team/{teamId}'],
    summary: 'team/{teamId}',
    description: 'Update a team in the company structure.',
    successDescription: '200 Success.',
  })
  .input(v.object({ teamId: v.string(), team: CompanyDataTeamInterfaceSchema }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TeamTeamId = os
  .route({
    method: 'DELETE',
    path: '/V1/team/{teamId}',
    tags: ['team/{teamId}'],
    summary: 'team/{teamId}',
    description: 'Delete a team from the company structure.',
    successStatus: 204,
  })
  .input(
    v.object({
      teamId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TemandoRmaRmaIdShipments = os
  .route({
    method: 'PUT',
    path: '/V1/temando/rma/{rmaId}/shipments',
    tags: ['temando/rma/{rmaId}/shipments'],
    summary: 'temando/rma/{rmaId}/shipments',
    description: 'Assign platform shipment IDs to a core RMA entity.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      rmaId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      returnShipmentIds: v.array(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of successfully assigned shipment IDs.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Transactions = os
  .route({
    method: 'GET',
    path: '/V1/transactions',
    tags: ['transactions'],
    summary: 'transactions',
    description:
      'Lists transactions that match specified search criteria. This call returns an array of objects, but detailed information about each object’s attributes might not be included. See https://devdocs.magento.com/codelinks/attributes.html#TransactionRepositoryInterface to determine which call to use to get detailed information about all attributes for an object.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
      'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
      'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
      'searchCriteria[pageSize]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'searchCriteria[currentPage]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SalesDataTransactionSearchResultInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TransactionsId = os
  .route({
    method: 'GET',
    path: '/V1/transactions/{id}',
    tags: ['transactions/{id}'],
    summary: 'transactions/{id}',
    description: 'Loads a specified transaction.',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SalesDataTransactionInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorldpayGuestCartsCartIdPaymentInformation = os
  .route({
    method: 'POST',
    path: '/V1/worldpay-guest-carts/{cartId}/payment-information',
    tags: ['worldpay-guest-carts/{cartId}/payment-information'],
    summary: 'worldpay-guest-carts/{cartId}/payment-information',
    description: 'Proxy handler for guest place order',
    successDescription: '200 Success.',
  })
  .input(
    v.object({
      cartId: v.string(),
      billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
      email: v.string(),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    }),
  )
  .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
