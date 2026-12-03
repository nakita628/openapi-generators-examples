import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
} from './components'

export const contract = {
  deleteV1AddressesAddressId: oc
    .route({
      method: 'DELETE',
      path: '/V1/addresses/{addressId}',
      tags: ['addresses/{addressId}'],
      summary: 'addresses/{addressId}',
      description: 'Delete customer address by ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        addressId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean').describe('true on success')),
  putV1AmazonBillingAddressAmazonOrderReferenceId: oc
    .route({
      method: 'PUT',
      path: '/V1/amazon-billing-address/{amazonOrderReferenceId}',
      tags: ['amazon-billing-address/{amazonOrderReferenceId}'],
      summary: 'amazon-billing-address/{amazonOrderReferenceId}',
      successDescription: '200 Success.',
    })
    .input(type({ amazonOrderReferenceId: type('string'), addressConsentToken: type('string') }))
    .output(type('string')),
  putV1AmazonShippingAddressAmazonOrderReferenceId: oc
    .route({
      method: 'PUT',
      path: '/V1/amazon-shipping-address/{amazonOrderReferenceId}',
      tags: ['amazon-shipping-address/{amazonOrderReferenceId}'],
      summary: 'amazon-shipping-address/{amazonOrderReferenceId}',
      successDescription: '200 Success.',
    })
    .input(type({ amazonOrderReferenceId: type('string'), addressConsentToken: type('string') }))
    .output(type('string')),
  deleteV1AmazonOrderRef: oc.route({
    method: 'DELETE',
    path: '/V1/amazon/order-ref',
    tags: ['amazon/order-ref'],
    summary: 'amazon/order-ref',
    successStatus: 204,
  }),
  getV1AnalyticsLink: oc
    .route({
      method: 'GET',
      path: '/V1/analytics/link',
      tags: ['analytics/link'],
      summary: 'analytics/link',
      successDescription: '200 Success.',
    })
    .output(AnalyticsDataLinkInterfaceSchema),
  getV1AttributeMetadataCustomer: oc
    .route({
      method: 'GET',
      path: '/V1/attributeMetadata/customer',
      tags: ['attributeMetadata/customer'],
      summary: 'attributeMetadata/customer',
      description: 'Get all attribute metadata.',
      successDescription: '200 Success.',
    })
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
  getV1AttributeMetadataCustomerAttributeAttributeCode: oc
    .route({
      method: 'GET',
      path: '/V1/attributeMetadata/customer/attribute/{attributeCode}',
      tags: ['attributeMetadata/customer/attribute/{attributeCode}'],
      summary: 'attributeMetadata/customer/attribute/{attributeCode}',
      description: 'Retrieve attribute metadata.',
      successDescription: '200 Success.',
    })
    .input(type({ attributeCode: type('string') }))
    .output(CustomerDataAttributeMetadataInterfaceSchema),
  getV1AttributeMetadataCustomerCustom: oc
    .route({
      method: 'GET',
      path: '/V1/attributeMetadata/customer/custom',
      tags: ['attributeMetadata/customer/custom'],
      summary: 'attributeMetadata/customer/custom',
      description: 'Get custom attributes metadata for the given data interface.',
      successDescription: '200 Success.',
    })
    .input(type({ 'dataInterfaceName?': type('string') }))
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
  getV1AttributeMetadataCustomerFormFormCode: oc
    .route({
      method: 'GET',
      path: '/V1/attributeMetadata/customer/form/{formCode}',
      tags: ['attributeMetadata/customer/form/{formCode}'],
      summary: 'attributeMetadata/customer/form/{formCode}',
      description: 'Retrieve all attributes filtered by form code',
      successDescription: '200 Success.',
    })
    .input(type({ formCode: type('string') }))
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
  getV1AttributeMetadataCustomerAddress: oc
    .route({
      method: 'GET',
      path: '/V1/attributeMetadata/customerAddress',
      tags: ['attributeMetadata/customerAddress'],
      summary: 'attributeMetadata/customerAddress',
      description: 'Get all attribute metadata.',
      successDescription: '200 Success.',
    })
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
  getV1AttributeMetadataCustomerAddressAttributeAttributeCode: oc
    .route({
      method: 'GET',
      path: '/V1/attributeMetadata/customerAddress/attribute/{attributeCode}',
      tags: ['attributeMetadata/customerAddress/attribute/{attributeCode}'],
      summary: 'attributeMetadata/customerAddress/attribute/{attributeCode}',
      description: 'Retrieve attribute metadata.',
      successDescription: '200 Success.',
    })
    .input(type({ attributeCode: type('string') }))
    .output(CustomerDataAttributeMetadataInterfaceSchema),
  getV1AttributeMetadataCustomerAddressCustom: oc
    .route({
      method: 'GET',
      path: '/V1/attributeMetadata/customerAddress/custom',
      tags: ['attributeMetadata/customerAddress/custom'],
      summary: 'attributeMetadata/customerAddress/custom',
      description: 'Get custom attributes metadata for the given data interface.',
      successDescription: '200 Success.',
    })
    .input(type({ 'dataInterfaceName?': type('string') }))
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
  getV1AttributeMetadataCustomerAddressFormFormCode: oc
    .route({
      method: 'GET',
      path: '/V1/attributeMetadata/customerAddress/form/{formCode}',
      tags: ['attributeMetadata/customerAddress/form/{formCode}'],
      summary: 'attributeMetadata/customerAddress/form/{formCode}',
      description: 'Retrieve all attributes filtered by form code',
      successDescription: '200 Success.',
    })
    .input(type({ formCode: type('string') }))
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
  getV1BulkBulkUuidDetailedStatus: oc
    .route({
      method: 'GET',
      path: '/V1/bulk/{bulkUuid}/detailed-status',
      tags: ['bulk/{bulkUuid}/detailed-status'],
      summary: 'bulk/{bulkUuid}/detailed-status',
      description: 'Get Bulk summary data with list of operations items full data.',
      successDescription: '200 Success.',
    })
    .input(type({ bulkUuid: type('string') }))
    .output(AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema),
  getV1BulkBulkUuidOperationStatusStatus: oc
    .route({
      method: 'GET',
      path: '/V1/bulk/{bulkUuid}/operation-status/{status}',
      tags: ['bulk/{bulkUuid}/operation-status/{status}'],
      summary: 'bulk/{bulkUuid}/operation-status/{status}',
      description: 'Get operations count by bulk uuid and status.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        bulkUuid: type('string'),
        status: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('number.integer')),
  getV1BulkBulkUuidStatus: oc
    .route({
      method: 'GET',
      path: '/V1/bulk/{bulkUuid}/status',
      tags: ['bulk/{bulkUuid}/status'],
      summary: 'bulk/{bulkUuid}/status',
      description: 'Get Bulk summary data with list of operations items short data.',
      successDescription: '200 Success.',
    })
    .input(type({ bulkUuid: type('string') }))
    .output(AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema),
  postV1BundleProductsOptionsAdd: oc
    .route({
      method: 'POST',
      path: '/V1/bundle-products/options/add',
      tags: ['bundle-products/options/add'],
      summary: 'bundle-products/options/add',
      description: 'Add new option for bundle product',
      successDescription: '200 Success.',
    })
    .input(type({ option: BundleDataOptionInterfaceSchema }))
    .output(type('number.integer')),
  getV1BundleProductsOptionsTypes: oc
    .route({
      method: 'GET',
      path: '/V1/bundle-products/options/types',
      tags: ['bundle-products/options/types'],
      summary: 'bundle-products/options/types',
      description: 'Get all types for options for bundle products',
      successDescription: '200 Success.',
    })
    .output(type(BundleDataOptionTypeInterfaceSchema).array()),
  putV1BundleProductsOptionsOptionId: oc
    .route({
      method: 'PUT',
      path: '/V1/bundle-products/options/{optionId}',
      tags: ['bundle-products/options/{optionId}'],
      summary: 'bundle-products/options/{optionId}',
      description: 'Add new option for bundle product',
      successDescription: '200 Success.',
    })
    .input(type({ optionId: type('string'), option: BundleDataOptionInterfaceSchema }))
    .output(type('number.integer')),
  getV1BundleProductsProductSkuChildren: oc
    .route({
      method: 'GET',
      path: '/V1/bundle-products/{productSku}/children',
      tags: ['bundle-products/{productSku}/children'],
      summary: 'bundle-products/{productSku}/children',
      description: 'Get all children for Bundle product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        productSku: type('string'),
        'optionId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(BundleDataLinkInterfaceSchema).array()),
  putV1BundleProductsSkuLinksId: oc
    .route({
      method: 'PUT',
      path: '/V1/bundle-products/{sku}/links/{id}',
      tags: ['bundle-products/{sku}/links/{id}'],
      summary: 'bundle-products/{sku}/links/{id}',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        id: type('string'),
        linkedProduct: BundleDataLinkInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  postV1BundleProductsSkuLinksOptionId: oc
    .route({
      method: 'POST',
      path: '/V1/bundle-products/{sku}/links/{optionId}',
      tags: ['bundle-products/{sku}/links/{optionId}'],
      summary: 'bundle-products/{sku}/links/{optionId}',
      description: 'Add child product to specified Bundle option by product sku',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        linkedProduct: BundleDataLinkInterfaceSchema,
      }),
    )
    .output(type('number.integer')),
  getV1BundleProductsSkuOptionsAll: oc
    .route({
      method: 'GET',
      path: '/V1/bundle-products/{sku}/options/all',
      tags: ['bundle-products/{sku}/options/all'],
      summary: 'bundle-products/{sku}/options/all',
      description: 'Get all options for bundle product',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string') }))
    .output(type(BundleDataOptionInterfaceSchema).array()),
  getV1BundleProductsSkuOptionsOptionId: oc
    .route({
      method: 'GET',
      path: '/V1/bundle-products/{sku}/options/{optionId}',
      tags: ['bundle-products/{sku}/options/{optionId}'],
      summary: 'bundle-products/{sku}/options/{optionId}',
      description: 'Get option for bundle product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(BundleDataOptionInterfaceSchema),
  deleteV1BundleProductsSkuOptionsOptionId: oc
    .route({
      method: 'DELETE',
      path: '/V1/bundle-products/{sku}/options/{optionId}',
      tags: ['bundle-products/{sku}/options/{optionId}'],
      summary: 'bundle-products/{sku}/options/{optionId}',
      description: 'Remove bundle option',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSku: oc
    .route({
      method: 'DELETE',
      path: '/V1/bundle-products/{sku}/options/{optionId}/children/{childSku}',
      tags: ['bundle-products/{sku}/options/{optionId}/children/{childSku}'],
      summary: 'bundle-products/{sku}/options/{optionId}/children/{childSku}',
      description: 'Remove product from Bundle product option',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        childSku: type('string'),
      }),
    )
    .output(type('boolean')),
  postV1Carts: oc
    .route({
      method: 'POST',
      path: '/V1/carts/',
      tags: ['carts/'],
      summary: 'carts/',
      description: 'Creates an empty cart and quote for a guest.',
      successDescription: '200 Success.',
    })
    .output(type('number.integer').describe('Cart ID.')),
  getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCode: oc
    .route({
      method: 'GET',
      path: '/V1/carts/guest-carts/{cartId}/checkGiftCard/{giftCardCode}',
      tags: ['carts/guest-carts/{cartId}/checkGiftCard/{giftCardCode}'],
      summary: 'carts/guest-carts/{cartId}/checkGiftCard/{giftCardCode}',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), giftCardCode: type('string') }))
    .output(type('number')),
  postV1CartsGuestCartsCartIdGiftCards: oc
    .route({
      method: 'POST',
      path: '/V1/carts/guest-carts/{cartId}/giftCards',
      tags: ['carts/guest-carts/{cartId}/giftCards'],
      summary: 'carts/guest-carts/{cartId}/giftCards',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCode: oc
    .route({
      method: 'DELETE',
      path: '/V1/carts/guest-carts/{cartId}/giftCards/{giftCardCode}',
      tags: ['carts/guest-carts/{cartId}/giftCards/{giftCardCode}'],
      summary: 'carts/guest-carts/{cartId}/giftCards/{giftCardCode}',
      description: 'Remove GiftCard Account entity',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), giftCardCode: type('string') }))
    .output(type('boolean')),
  getV1CartsLicence: oc
    .route({
      method: 'GET',
      path: '/V1/carts/licence',
      tags: ['carts/licence'],
      summary: 'carts/licence',
      description: 'Lists active checkout agreements.',
      successDescription: '200 Success.',
    })
    .output(type(CheckoutAgreementsDataAgreementInterfaceSchema).array()),
  getV1CartsMine: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine',
      tags: ['carts/mine'],
      summary: 'carts/mine',
      description: 'Returns information for the cart for a specified customer.',
      successDescription: '200 Success.',
    })
    .output(QuoteDataCartInterfaceSchema),
  postV1CartsMine: oc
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
      type('number.integer').describe(
        'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
      ),
    ),
  putV1CartsMine: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/mine',
      tags: ['carts/mine'],
      summary: 'carts/mine',
      description: 'Save quote',
    })
    .input(type({ quote: QuoteDataCartInterfaceSchema })),
  postV1CartsMineBalanceApply: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/balance/apply',
      tags: ['carts/mine/balance/apply'],
      summary: 'carts/mine/balance/apply',
      description: 'Apply store credit.',
      successDescription: '200 Success.',
    })
    .output(type('boolean')),
  postV1CartsMineBalanceUnapply: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/balance/unapply',
      tags: ['carts/mine/balance/unapply'],
      summary: 'carts/mine/balance/unapply',
      description: 'Unapply store credit.',
      successDescription: '200 Success.',
    })
    .output(type('boolean')),
  getV1CartsMineBillingAddress: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/billing-address',
      tags: ['carts/mine/billing-address'],
      summary: 'carts/mine/billing-address',
      description: 'Returns the billing address for a specified quote.',
      successDescription: '200 Success.',
    })
    .output(QuoteDataAddressInterfaceSchema),
  postV1CartsMineBillingAddress: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/billing-address',
      tags: ['carts/mine/billing-address'],
      summary: 'carts/mine/billing-address',
      description: 'Assigns a specified billing address to a specified cart.',
      successDescription: '200 Success.',
    })
    .input(type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }))
    .output(type('number.integer').describe('Address ID.')),
  getV1CartsMineCheckGiftCardGiftCardCode: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/checkGiftCard/{giftCardCode}',
      tags: ['carts/mine/checkGiftCard/{giftCardCode}'],
      summary: 'carts/mine/checkGiftCard/{giftCardCode}',
      successDescription: '200 Success.',
    })
    .input(type({ giftCardCode: type('string') }))
    .output(type('number')),
  postV1CartsMineCheckoutFields: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/checkout-fields',
      tags: ['carts/mine/checkout-fields'],
      summary: 'carts/mine/checkout-fields',
      successStatus: 201,
    })
    .input(type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() })),
  putV1CartsMineCollectTotals: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/mine/collect-totals',
      tags: ['carts/mine/collect-totals'],
      summary: 'carts/mine/collect-totals',
      description: 'Set shipping/billing methods and additional data for cart and collect totals.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        'shippingCarrierCode?': type('string').describe('The carrier code.'),
        'shippingMethodCode?': type('string').describe('The shipping method code.'),
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema),
  putV1CartsMineCollectionPointSearchRequest: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/mine/collection-point/search-request',
      tags: ['carts/mine/collection-point/search-request'],
      summary: 'carts/mine/collection-point/search-request',
      successDescription: '200 Success.',
    })
    .input(type({ countryId: 'string', postcode: 'string' }))
    .output(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema),
  deleteV1CartsMineCollectionPointSearchRequest: oc
    .route({
      method: 'DELETE',
      path: '/V1/carts/mine/collection-point/search-request',
      tags: ['carts/mine/collection-point/search-request'],
      summary: 'carts/mine/collection-point/search-request',
      successDescription: '200 Success.',
    })
    .output(type('boolean')),
  getV1CartsMineCollectionPointSearchResult: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/collection-point/search-result',
      tags: ['carts/mine/collection-point/search-result'],
      summary: 'carts/mine/collection-point/search-result',
      successDescription: '200 Success.',
    })
    .output(type(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema).array()),
  postV1CartsMineCollectionPointSelect: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/collection-point/select',
      tags: ['carts/mine/collection-point/select'],
      summary: 'carts/mine/collection-point/select',
      successDescription: '200 Success.',
    })
    .input(type({ entityId: 'number.integer' }))
    .output(type('boolean')),
  getV1CartsMineCoupons: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/coupons',
      tags: ['carts/mine/coupons'],
      summary: 'carts/mine/coupons',
      description: 'Returns information for a coupon in a specified cart.',
      successDescription: '200 Success.',
    })
    .output(type('string').describe('The coupon code data.')),
  deleteV1CartsMineCoupons: oc
    .route({
      method: 'DELETE',
      path: '/V1/carts/mine/coupons',
      tags: ['carts/mine/coupons'],
      summary: 'carts/mine/coupons',
      description: 'Deletes a coupon from a specified cart.',
      successDescription: '200 Success.',
    })
    .output(type('boolean')),
  putV1CartsMineCouponsCouponCode: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/mine/coupons/{couponCode}',
      tags: ['carts/mine/coupons/{couponCode}'],
      summary: 'carts/mine/coupons/{couponCode}',
      description: 'Adds a coupon by code to a specified cart.',
      successDescription: '200 Success.',
    })
    .input(type({ couponCode: type('string') }))
    .output(type('boolean')),
  postV1CartsMineDeliveryOption: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/delivery-option',
      tags: ['carts/mine/delivery-option'],
      summary: 'carts/mine/delivery-option',
      description: 'Handle selected delivery option.',
      successStatus: 201,
    })
    .input(type({ selectedOption: 'string' })),
  postV1CartsMineEstimateShippingMethods: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/estimate-shipping-methods',
      tags: ['carts/mine/estimate-shipping-methods'],
      summary: 'carts/mine/estimate-shipping-methods',
      description: 'Estimate shipping by address and return list of available shipping methods',
      successDescription: '200 Success.',
    })
    .input(type({ address: QuoteDataAddressInterfaceSchema }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema).array().describe('An array of shipping methods'),
    ),
  postV1CartsMineEstimateShippingMethodsByAddressId: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/estimate-shipping-methods-by-address-id',
      tags: ['carts/mine/estimate-shipping-methods-by-address-id'],
      summary: 'carts/mine/estimate-shipping-methods-by-address-id',
      description: 'Estimate shipping',
      successDescription: '200 Success.',
    })
    .input(type({ addressId: type('number.integer').describe('The estimate address id') }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    ),
  getV1CartsMineGiftMessage: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/gift-message',
      tags: ['carts/mine/gift-message'],
      summary: 'carts/mine/gift-message',
      description: 'Return the gift message for a specified order.',
      successDescription: '200 Success.',
    })
    .output(GiftMessageDataMessageInterfaceSchema),
  postV1CartsMineGiftMessage: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/gift-message',
      tags: ['carts/mine/gift-message'],
      summary: 'carts/mine/gift-message',
      description: 'Set the gift message for an entire order.',
      successDescription: '200 Success.',
    })
    .input(type({ giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(type('boolean')),
  getV1CartsMineGiftMessageItemId: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/gift-message/{itemId}',
      tags: ['carts/mine/gift-message/{itemId}'],
      summary: 'carts/mine/gift-message/{itemId}',
      description: 'Return the gift message for a specified item in a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GiftMessageDataMessageInterfaceSchema),
  postV1CartsMineGiftMessageItemId: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/gift-message/{itemId}',
      tags: ['carts/mine/gift-message/{itemId}'],
      summary: 'carts/mine/gift-message/{itemId}',
      description: 'Set the gift message for a specified item in a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  postV1CartsMineGiftCards: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/giftCards',
      tags: ['carts/mine/giftCards'],
      summary: 'carts/mine/giftCards',
      successDescription: '200 Success.',
    })
    .input(type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }))
    .output(type('boolean')),
  deleteV1CartsMineGiftCardsGiftCardCode: oc
    .route({
      method: 'DELETE',
      path: '/V1/carts/mine/giftCards/{giftCardCode}',
      tags: ['carts/mine/giftCards/{giftCardCode}'],
      summary: 'carts/mine/giftCards/{giftCardCode}',
      description: 'Remove GiftCard Account entity',
      successDescription: '200 Success.',
    })
    .input(type({ giftCardCode: type('string') }))
    .output(type('boolean')),
  getV1CartsMineItems: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/items',
      tags: ['carts/mine/items'],
      summary: 'carts/mine/items',
      description: 'Lists items that are assigned to a specified cart.',
      successDescription: '200 Success.',
    })
    .output(type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.')),
  postV1CartsMineItems: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/items',
      tags: ['carts/mine/items'],
      summary: 'carts/mine/items',
      description: 'Add/update the specified cart item.',
      successDescription: '200 Success.',
    })
    .input(type({ cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema),
  putV1CartsMineItemsItemId: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/mine/items/{itemId}',
      tags: ['carts/mine/items/{itemId}'],
      summary: 'carts/mine/items/{itemId}',
      description: 'Add/update the specified cart item.',
      successDescription: '200 Success.',
    })
    .input(type({ itemId: type('string'), cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema),
  deleteV1CartsMineItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/V1/carts/mine/items/{itemId}',
      tags: ['carts/mine/items/{itemId}'],
      summary: 'carts/mine/items/{itemId}',
      description: 'Removes the specified item from the specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  putV1CartsMineOrder: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/mine/order',
      tags: ['carts/mine/order'],
      summary: 'carts/mine/order',
      description: 'Places an order for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema }))
    .output(type('number.integer').describe('Order ID.')),
  getV1CartsMinePaymentInformation: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/payment-information',
      tags: ['carts/mine/payment-information'],
      summary: 'carts/mine/payment-information',
      description: 'Get payment information',
      successDescription: '200 Success.',
    })
    .output(CheckoutDataPaymentDetailsInterfaceSchema),
  postV1CartsMinePaymentInformation: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/payment-information',
      tags: ['carts/mine/payment-information'],
      summary: 'carts/mine/payment-information',
      description: 'Set payment information and place order for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.')),
  getV1CartsMinePaymentMethods: oc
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
      type(QuoteDataPaymentMethodInterfaceSchema).array().describe('Array of payment methods.'),
    ),
  getV1CartsMineSelectedPaymentMethod: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/selected-payment-method',
      tags: ['carts/mine/selected-payment-method'],
      summary: 'carts/mine/selected-payment-method',
      description: 'Returns the payment method for a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .output(QuoteDataPaymentInterfaceSchema),
  putV1CartsMineSelectedPaymentMethod: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/mine/selected-payment-method',
      tags: ['carts/mine/selected-payment-method'],
      summary: 'carts/mine/selected-payment-method',
      description: 'Adds a specified payment method to a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(type({ method: QuoteDataPaymentInterfaceSchema }))
    .output(type('string').describe('redirect url or error message.')),
  postV1CartsMineSetPaymentInformation: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/set-payment-information',
      tags: ['carts/mine/set-payment-information'],
      summary: 'carts/mine/set-payment-information',
      description: 'Set payment information for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.')),
  postV1CartsMineShippingInformation: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/shipping-information',
      tags: ['carts/mine/shipping-information'],
      summary: 'carts/mine/shipping-information',
      successDescription: '200 Success.',
    })
    .input(type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema),
  getV1CartsMineShippingMethods: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/shipping-methods',
      tags: ['carts/mine/shipping-methods'],
      summary: 'carts/mine/shipping-methods',
      description: 'Lists applicable shipping methods for a specified quote.',
      successDescription: '200 Success.',
    })
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    ),
  getV1CartsMineTotals: oc
    .route({
      method: 'GET',
      path: '/V1/carts/mine/totals',
      tags: ['carts/mine/totals'],
      summary: 'carts/mine/totals',
      description: 'Returns quote totals data for a specified cart.',
      successDescription: '200 Success.',
    })
    .output(QuoteDataTotalsInterfaceSchema),
  postV1CartsMineTotalsInformation: oc
    .route({
      method: 'POST',
      path: '/V1/carts/mine/totals-information',
      tags: ['carts/mine/totals-information'],
      summary: 'carts/mine/totals-information',
      description: 'Calculate quote totals based on address and shipping method.',
      successDescription: '200 Success.',
    })
    .input(type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }))
    .output(QuoteDataTotalsInterfaceSchema),
  getV1CartsSearch: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(QuoteDataCartSearchResultsInterfaceSchema),
  getV1CartsCartId: oc
    .route({
      method: 'GET',
      path: '/V1/carts/{cartId}',
      tags: ['carts/{cartId}'],
      summary: 'carts/{cartId}',
      description: 'Enables an administrative user to return information for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(QuoteDataCartInterfaceSchema),
  putV1CartsCartId: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/{cartId}',
      tags: ['carts/{cartId}'],
      summary: 'carts/{cartId}',
      description: 'Assigns a specified customer to a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        customerId: type('number.integer').describe('The customer ID.'),
        storeId: type('number.integer'),
      }),
    )
    .output(type('boolean')),
  getV1CartsCartIdBillingAddress: oc
    .route({
      method: 'GET',
      path: '/V1/carts/{cartId}/billing-address',
      tags: ['carts/{cartId}/billing-address'],
      summary: 'carts/{cartId}/billing-address',
      description: 'Returns the billing address for a specified quote.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(QuoteDataAddressInterfaceSchema),
  postV1CartsCartIdBillingAddress: oc
    .route({
      method: 'POST',
      path: '/V1/carts/{cartId}/billing-address',
      tags: ['carts/{cartId}/billing-address'],
      summary: 'carts/{cartId}/billing-address',
      description: 'Assigns a specified billing address to a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        address: QuoteDataAddressInterfaceSchema,
        'useForShipping?': type('boolean'),
      }),
    )
    .output(type('number.integer').describe('Address ID.')),
  getV1CartsCartIdCoupons: oc
    .route({
      method: 'GET',
      path: '/V1/carts/{cartId}/coupons',
      tags: ['carts/{cartId}/coupons'],
      summary: 'carts/{cartId}/coupons',
      description: 'Returns information for a coupon in a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('string').describe('The coupon code data.')),
  deleteV1CartsCartIdCoupons: oc
    .route({
      method: 'DELETE',
      path: '/V1/carts/{cartId}/coupons',
      tags: ['carts/{cartId}/coupons'],
      summary: 'carts/{cartId}/coupons',
      description: 'Deletes a coupon from a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  putV1CartsCartIdCouponsCouponCode: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/{cartId}/coupons/{couponCode}',
      tags: ['carts/{cartId}/coupons/{couponCode}'],
      summary: 'carts/{cartId}/coupons/{couponCode}',
      description: 'Adds a coupon by code to a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        couponCode: type('string'),
      }),
    )
    .output(type('boolean')),
  postV1CartsCartIdEstimateShippingMethods: oc
    .route({
      method: 'POST',
      path: '/V1/carts/{cartId}/estimate-shipping-methods',
      tags: ['carts/{cartId}/estimate-shipping-methods'],
      summary: 'carts/{cartId}/estimate-shipping-methods',
      description: 'Estimate shipping by address and return list of available shipping methods',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), address: QuoteDataAddressInterfaceSchema }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema).array().describe('An array of shipping methods'),
    ),
  postV1CartsCartIdEstimateShippingMethodsByAddressId: oc
    .route({
      method: 'POST',
      path: '/V1/carts/{cartId}/estimate-shipping-methods-by-address-id',
      tags: ['carts/{cartId}/estimate-shipping-methods-by-address-id'],
      summary: 'carts/{cartId}/estimate-shipping-methods-by-address-id',
      description: 'Estimate shipping',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        addressId: type('number.integer').describe('The estimate address id'),
      }),
    )
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    ),
  getV1CartsCartIdGiftMessage: oc
    .route({
      method: 'GET',
      path: '/V1/carts/{cartId}/gift-message',
      tags: ['carts/{cartId}/gift-message'],
      summary: 'carts/{cartId}/gift-message',
      description: 'Return the gift message for a specified order.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GiftMessageDataMessageInterfaceSchema),
  postV1CartsCartIdGiftMessage: oc
    .route({
      method: 'POST',
      path: '/V1/carts/{cartId}/gift-message',
      tags: ['carts/{cartId}/gift-message'],
      summary: 'carts/{cartId}/gift-message',
      description: 'Set the gift message for an entire order.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  getV1CartsCartIdGiftMessageItemId: oc
    .route({
      method: 'GET',
      path: '/V1/carts/{cartId}/gift-message/{itemId}',
      tags: ['carts/{cartId}/gift-message/{itemId}'],
      summary: 'carts/{cartId}/gift-message/{itemId}',
      description: 'Return the gift message for a specified item in a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GiftMessageDataMessageInterfaceSchema),
  postV1CartsCartIdGiftMessageItemId: oc
    .route({
      method: 'POST',
      path: '/V1/carts/{cartId}/gift-message/{itemId}',
      tags: ['carts/{cartId}/gift-message/{itemId}'],
      summary: 'carts/{cartId}/gift-message/{itemId}',
      description: 'Set the gift message for a specified item in a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  putV1CartsCartIdGiftCards: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/{cartId}/giftCards',
      tags: ['carts/{cartId}/giftCards'],
      summary: 'carts/{cartId}/giftCards',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  deleteV1CartsCartIdGiftCardsGiftCardCode: oc
    .route({
      method: 'DELETE',
      path: '/V1/carts/{cartId}/giftCards/{giftCardCode}',
      tags: ['carts/{cartId}/giftCards/{giftCardCode}'],
      summary: 'carts/{cartId}/giftCards/{giftCardCode}',
      description: 'Remove GiftCard Account entity',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        giftCardCode: type('string'),
      }),
    )
    .output(type('boolean')),
  getV1CartsCartIdItems: oc
    .route({
      method: 'GET',
      path: '/V1/carts/{cartId}/items',
      tags: ['carts/{cartId}/items'],
      summary: 'carts/{cartId}/items',
      description: 'Lists items that are assigned to a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.')),
  putV1CartsCartIdItemsItemId: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/{cartId}/items/{itemId}',
      tags: ['carts/{cartId}/items/{itemId}'],
      summary: 'carts/{cartId}/items/{itemId}',
      description: 'Add/update the specified cart item.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        itemId: type('string'),
        cartItem: QuoteDataCartItemInterfaceSchema,
      }),
    )
    .output(QuoteDataCartItemInterfaceSchema),
  deleteV1CartsCartIdItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/V1/carts/{cartId}/items/{itemId}',
      tags: ['carts/{cartId}/items/{itemId}'],
      summary: 'carts/{cartId}/items/{itemId}',
      description: 'Removes the specified item from the specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  putV1CartsCartIdOrder: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/{cartId}/order',
      tags: ['carts/{cartId}/order'],
      summary: 'carts/{cartId}/order',
      description: 'Places an order for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'paymentMethod?': QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.')),
  getV1CartsCartIdPaymentMethods: oc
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
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(QuoteDataPaymentMethodInterfaceSchema).array().describe('Array of payment methods.'),
    ),
  getV1CartsCartIdSelectedPaymentMethod: oc
    .route({
      method: 'GET',
      path: '/V1/carts/{cartId}/selected-payment-method',
      tags: ['carts/{cartId}/selected-payment-method'],
      summary: 'carts/{cartId}/selected-payment-method',
      description: 'Returns the payment method for a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(QuoteDataPaymentInterfaceSchema),
  putV1CartsCartIdSelectedPaymentMethod: oc
    .route({
      method: 'PUT',
      path: '/V1/carts/{cartId}/selected-payment-method',
      tags: ['carts/{cartId}/selected-payment-method'],
      summary: 'carts/{cartId}/selected-payment-method',
      description: 'Adds a specified payment method to a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        method: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('string').describe('redirect url or error message.')),
  postV1CartsCartIdShippingInformation: oc
    .route({
      method: 'POST',
      path: '/V1/carts/{cartId}/shipping-information',
      tags: ['carts/{cartId}/shipping-information'],
      summary: 'carts/{cartId}/shipping-information',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema),
  getV1CartsCartIdShippingMethods: oc
    .route({
      method: 'GET',
      path: '/V1/carts/{cartId}/shipping-methods',
      tags: ['carts/{cartId}/shipping-methods'],
      summary: 'carts/{cartId}/shipping-methods',
      description: 'Lists applicable shipping methods for a specified quote.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    ),
  getV1CartsCartIdTotals: oc
    .route({
      method: 'GET',
      path: '/V1/carts/{cartId}/totals',
      tags: ['carts/{cartId}/totals'],
      summary: 'carts/{cartId}/totals',
      description: 'Returns quote totals data for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema),
  postV1CartsCartIdTotalsInformation: oc
    .route({
      method: 'POST',
      path: '/V1/carts/{cartId}/totals-information',
      tags: ['carts/{cartId}/totals-information'],
      summary: 'carts/{cartId}/totals-information',
      description: 'Calculate quote totals based on address and shipping method.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema),
  getV1CartsQuoteIdGiftCards: oc
    .route({
      method: 'GET',
      path: '/V1/carts/{quoteId}/giftCards',
      tags: ['carts/{quoteId}/giftCards'],
      summary: 'carts/{quoteId}/giftCards',
      description: 'Return GiftCard Account cards',
      successDescription: '200 Success.',
    })
    .input(
      type({
        quoteId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GiftCardAccountDataGiftCardAccountInterfaceSchema),
  postV1CartsQuoteIdItems: oc
    .route({
      method: 'POST',
      path: '/V1/carts/{quoteId}/items',
      tags: ['carts/{quoteId}/items'],
      summary: 'carts/{quoteId}/items',
      description: 'Add/update the specified cart item.',
      successDescription: '200 Success.',
    })
    .input(type({ quoteId: type('string'), cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema),
  getV1Categories: oc
    .route({
      method: 'GET',
      path: '/V1/categories',
      tags: ['categories'],
      summary: 'categories',
      description: 'Retrieve list of categories',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'rootCategoryId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogDataCategoryTreeInterfaceSchema),
  postV1Categories: oc
    .route({
      method: 'POST',
      path: '/V1/categories',
      tags: ['categories'],
      summary: 'categories',
      description: 'Create category service',
      successDescription: '200 Success.',
    })
    .input(type({ category: CatalogDataCategoryInterfaceSchema }))
    .output(CatalogDataCategoryInterfaceSchema),
  getV1CategoriesAttributes: oc
    .route({
      method: 'GET',
      path: '/V1/categories/attributes',
      tags: ['categories/attributes'],
      summary: 'categories/attributes',
      description: 'Retrieve all attributes for entity type',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogDataCategoryAttributeSearchResultsInterfaceSchema),
  getV1CategoriesAttributesAttributeCode: oc
    .route({
      method: 'GET',
      path: '/V1/categories/attributes/{attributeCode}',
      tags: ['categories/attributes/{attributeCode}'],
      summary: 'categories/attributes/{attributeCode}',
      description: 'Retrieve specific attribute',
      successDescription: '200 Success.',
    })
    .input(type({ attributeCode: type('string') }))
    .output(CatalogDataCategoryAttributeInterfaceSchema),
  getV1CategoriesAttributesAttributeCodeOptions: oc
    .route({
      method: 'GET',
      path: '/V1/categories/attributes/{attributeCode}/options',
      tags: ['categories/attributes/{attributeCode}/options'],
      summary: 'categories/attributes/{attributeCode}/options',
      description: 'Retrieve list of attribute options',
      successDescription: '200 Success.',
    })
    .input(type({ attributeCode: type('string') }))
    .output(type(EavDataAttributeOptionInterfaceSchema).array()),
  getV1CategoriesList: oc
    .route({
      method: 'GET',
      path: '/V1/categories/list',
      tags: ['categories/list'],
      summary: 'categories/list',
      description: 'Get category list',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogDataCategorySearchResultsInterfaceSchema),
  getV1CategoriesCategoryId: oc
    .route({
      method: 'GET',
      path: '/V1/categories/{categoryId}',
      tags: ['categories/{categoryId}'],
      summary: 'categories/{categoryId}',
      description: 'Get info about category by category id',
      successDescription: '200 Success.',
    })
    .input(
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'storeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogDataCategoryInterfaceSchema),
  deleteV1CategoriesCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/V1/categories/{categoryId}',
      tags: ['categories/{categoryId}'],
      summary: 'categories/{categoryId}',
      description: 'Delete category by identifier',
      successDescription: '200 Success.',
    })
    .input(
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean').describe('Will returned True if deleted')),
  putV1CategoriesCategoryIdMove: oc
    .route({
      method: 'PUT',
      path: '/V1/categories/{categoryId}/move',
      tags: ['categories/{categoryId}/move'],
      summary: 'categories/{categoryId}/move',
      description: 'Move category',
      successDescription: '200 Success.',
    })
    .input(
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'afterId?': type('number.integer'),
        parentId: type('number.integer'),
      }),
    )
    .output(type('boolean')),
  getV1CategoriesCategoryIdProducts: oc
    .route({
      method: 'GET',
      path: '/V1/categories/{categoryId}/products',
      tags: ['categories/{categoryId}/products'],
      summary: 'categories/{categoryId}/products',
      description: 'Get products assigned to category',
      successDescription: '200 Success.',
    })
    .input(
      type({
        categoryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CatalogDataCategoryProductLinkInterfaceSchema).array()),
  postV1CategoriesCategoryIdProducts: oc
    .route({
      method: 'POST',
      path: '/V1/categories/{categoryId}/products',
      tags: ['categories/{categoryId}/products'],
      summary: 'categories/{categoryId}/products',
      description: 'Assign a product to the required category',
      successDescription: '200 Success.',
    })
    .input(
      type({
        categoryId: type('string'),
        productLink: CatalogDataCategoryProductLinkInterfaceSchema,
      }),
    )
    .output(type('boolean').describe('will returned True if assigned')),
  putV1CategoriesCategoryIdProducts: oc
    .route({
      method: 'PUT',
      path: '/V1/categories/{categoryId}/products',
      tags: ['categories/{categoryId}/products'],
      summary: 'categories/{categoryId}/products',
      description: 'Assign a product to the required category',
      successDescription: '200 Success.',
    })
    .input(
      type({
        categoryId: type('string'),
        productLink: CatalogDataCategoryProductLinkInterfaceSchema,
      }),
    )
    .output(type('boolean').describe('will returned True if assigned')),
  deleteV1CategoriesCategoryIdProductsSku: oc
    .route({
      method: 'DELETE',
      path: '/V1/categories/{categoryId}/products/{sku}',
      tags: ['categories/{categoryId}/products/{sku}'],
      summary: 'categories/{categoryId}/products/{sku}',
      description: 'Remove the product assignment from the category by category id and sku',
      successDescription: '200 Success.',
    })
    .input(type({ categoryId: type('string'), sku: type('string') }))
    .output(type('boolean').describe('will returned True if products successfully deleted')),
  putV1CategoriesId: oc
    .route({
      method: 'PUT',
      path: '/V1/categories/{id}',
      tags: ['categories/{id}'],
      summary: 'categories/{id}',
      description: 'Create category service',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), category: CatalogDataCategoryInterfaceSchema }))
    .output(CatalogDataCategoryInterfaceSchema),
  postV1CmsBlock: oc
    .route({
      method: 'POST',
      path: '/V1/cmsBlock',
      tags: ['cmsBlock'],
      summary: 'cmsBlock',
      description: 'Save block.',
      successDescription: '200 Success.',
    })
    .input(type({ block: CmsDataBlockInterfaceSchema }))
    .output(CmsDataBlockInterfaceSchema),
  getV1CmsBlockSearch: oc
    .route({
      method: 'GET',
      path: '/V1/cmsBlock/search',
      tags: ['cmsBlock/search'],
      summary: 'cmsBlock/search',
      description: 'Retrieve blocks matching the specified criteria.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CmsDataBlockSearchResultsInterfaceSchema),
  getV1CmsBlockBlockId: oc
    .route({
      method: 'GET',
      path: '/V1/cmsBlock/{blockId}',
      tags: ['cmsBlock/{blockId}'],
      summary: 'cmsBlock/{blockId}',
      description: 'Retrieve block.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        blockId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CmsDataBlockInterfaceSchema),
  deleteV1CmsBlockBlockId: oc
    .route({
      method: 'DELETE',
      path: '/V1/cmsBlock/{blockId}',
      tags: ['cmsBlock/{blockId}'],
      summary: 'cmsBlock/{blockId}',
      description: 'Delete block by ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        blockId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean').describe('true on success')),
  putV1CmsBlockId: oc
    .route({
      method: 'PUT',
      path: '/V1/cmsBlock/{id}',
      tags: ['cmsBlock/{id}'],
      summary: 'cmsBlock/{id}',
      description: 'Save block.',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), block: CmsDataBlockInterfaceSchema }))
    .output(CmsDataBlockInterfaceSchema),
  postV1CmsPage: oc
    .route({
      method: 'POST',
      path: '/V1/cmsPage',
      tags: ['cmsPage'],
      summary: 'cmsPage',
      description: 'Save page.',
      successDescription: '200 Success.',
    })
    .input(type({ page: CmsDataPageInterfaceSchema }))
    .output(CmsDataPageInterfaceSchema),
  getV1CmsPageSearch: oc
    .route({
      method: 'GET',
      path: '/V1/cmsPage/search',
      tags: ['cmsPage/search'],
      summary: 'cmsPage/search',
      description: 'Retrieve pages matching the specified criteria.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CmsDataPageSearchResultsInterfaceSchema),
  putV1CmsPageId: oc
    .route({
      method: 'PUT',
      path: '/V1/cmsPage/{id}',
      tags: ['cmsPage/{id}'],
      summary: 'cmsPage/{id}',
      description: 'Save page.',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), page: CmsDataPageInterfaceSchema }))
    .output(CmsDataPageInterfaceSchema),
  getV1CmsPagePageId: oc
    .route({
      method: 'GET',
      path: '/V1/cmsPage/{pageId}',
      tags: ['cmsPage/{pageId}'],
      summary: 'cmsPage/{pageId}',
      description: 'Retrieve page.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        pageId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CmsDataPageInterfaceSchema),
  deleteV1CmsPagePageId: oc
    .route({
      method: 'DELETE',
      path: '/V1/cmsPage/{pageId}',
      tags: ['cmsPage/{pageId}'],
      summary: 'cmsPage/{pageId}',
      description: 'Delete page by ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        pageId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean').describe('true on success')),
  getV1Company: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CompanyDataCompanySearchResultsInterfaceSchema),
  postV1Company: oc
    .route({
      method: 'POST',
      path: '/V1/company/',
      tags: ['company/'],
      summary: 'company/',
      description: 'Create or update a company account.',
      successDescription: '200 Success.',
    })
    .input(type({ company: CompanyDataCompanyInterfaceSchema }))
    .output(CompanyDataCompanyInterfaceSchema),
  putV1CompanyAssignRoles: oc
    .route({
      method: 'PUT',
      path: '/V1/company/assignRoles',
      tags: ['company/assignRoles'],
      summary: 'company/assignRoles',
      description: 'Change a role for a company user.',
      successDescription: '200 Success.',
    })
    .input(type({ roles: type(CompanyDataRoleInterfaceSchema).array(), userId: 'number.integer' }))
    .output(type('boolean')),
  getV1CompanyRole: oc
    .route({
      method: 'GET',
      path: '/V1/company/role/',
      tags: ['company/role/'],
      summary: 'company/role/',
      description: 'Returns the list of roles and permissions for a specified company.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CompanyDataRoleSearchResultsInterfaceSchema),
  postV1CompanyRole: oc
    .route({
      method: 'POST',
      path: '/V1/company/role/',
      tags: ['company/role/'],
      summary: 'company/role/',
      description: 'Create or update a role for a selected company.',
      successDescription: '200 Success.',
    })
    .input(type({ role: CompanyDataRoleInterfaceSchema }))
    .output(CompanyDataRoleInterfaceSchema),
  putV1CompanyRoleId: oc
    .route({
      method: 'PUT',
      path: '/V1/company/role/{id}',
      tags: ['company/role/{id}'],
      summary: 'company/role/{id}',
      description: 'Create or update a role for a selected company.',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), role: CompanyDataRoleInterfaceSchema }))
    .output(CompanyDataRoleInterfaceSchema),
  getV1CompanyRoleRoleId: oc
    .route({
      method: 'GET',
      path: '/V1/company/role/{roleId}',
      tags: ['company/role/{roleId}'],
      summary: 'company/role/{roleId}',
      description: 'Returns the list of permissions for a specified role.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        roleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CompanyDataRoleInterfaceSchema),
  deleteV1CompanyRoleRoleId: oc
    .route({
      method: 'DELETE',
      path: '/V1/company/role/{roleId}',
      tags: ['company/role/{roleId}'],
      summary: 'company/role/{roleId}',
      description: 'Delete a role.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        roleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1CompanyRoleRoleIdUsers: oc
    .route({
      method: 'GET',
      path: '/V1/company/role/{roleId}/users',
      tags: ['company/role/{roleId}/users'],
      summary: 'company/role/{roleId}/users',
      description: 'View the list of company users assigned to a specified role.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        roleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CustomerDataCustomerInterfaceSchema).array()),
  getV1CompanyCompanyId: oc
    .route({
      method: 'GET',
      path: '/V1/company/{companyId}',
      tags: ['company/{companyId}'],
      summary: 'company/{companyId}',
      description: 'Returns company details.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        companyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CompanyDataCompanyInterfaceSchema),
  putV1CompanyCompanyId: oc
    .route({
      method: 'PUT',
      path: '/V1/company/{companyId}',
      tags: ['company/{companyId}'],
      summary: 'company/{companyId}',
      description: 'Create or update a company account.',
      successDescription: '200 Success.',
    })
    .input(type({ companyId: type('string'), company: CompanyDataCompanyInterfaceSchema }))
    .output(CompanyDataCompanyInterfaceSchema),
  deleteV1CompanyCompanyId: oc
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
      type({
        companyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1CompanyCredits: oc
    .route({
      method: 'GET',
      path: '/V1/companyCredits/',
      tags: ['companyCredits/'],
      summary: 'companyCredits/',
      description: 'Returns the list of credits for specified companies.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CompanyCreditDataCreditLimitSearchResultsInterfaceSchema),
  getV1CompanyCreditsCompanyCompanyId: oc
    .route({
      method: 'GET',
      path: '/V1/companyCredits/company/{companyId}',
      tags: ['companyCredits/company/{companyId}'],
      summary: 'companyCredits/company/{companyId}',
      description: 'Returns data on the credit limit for a specified company.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        companyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CompanyCreditDataCreditLimitInterfaceSchema),
  getV1CompanyCreditsHistory: oc
    .route({
      method: 'GET',
      path: '/V1/companyCredits/history',
      tags: ['companyCredits/history'],
      summary: 'companyCredits/history',
      description: 'Returns the credit history for one or more companies.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CompanyCreditDataHistorySearchResultsInterfaceSchema),
  putV1CompanyCreditsHistoryHistoryId: oc
    .route({
      method: 'PUT',
      path: '/V1/companyCredits/history/{historyId}',
      tags: ['companyCredits/history/{historyId}'],
      summary: 'companyCredits/history/{historyId}',
      description: 'Update the PO Number and/or comment for a Reimburse transaction.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        historyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comment?': type('string').describe('[optional]'),
        'purchaseOrder?': type('string').describe('[optional]'),
      }),
    )
    .output(type('boolean').describe('true on success')),
  getV1CompanyCreditsCreditId: oc
    .route({
      method: 'GET',
      path: '/V1/companyCredits/{creditId}',
      tags: ['companyCredits/{creditId}'],
      summary: 'companyCredits/{creditId}',
      description: 'Returns data on the credit limit for a specified credit limit ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        creditId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CompanyCreditDataCreditLimitInterfaceSchema),
  postV1CompanyCreditsCreditIdDecreaseBalance: oc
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
      type({
        creditId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comment?': type('string').describe('[optional]'),
        currency: type('string'),
        operationType: type('number.integer'),
        'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
        value: type('number'),
      }),
    )
    .output(type('boolean').describe('true on success')),
  postV1CompanyCreditsCreditIdIncreaseBalance: oc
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
      type({
        creditId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comment?': type('string').describe('[optional]'),
        currency: type('string'),
        operationType: type('number.integer'),
        'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
        value: type('number'),
      }),
    )
    .output(type('boolean').describe('true on success')),
  putV1CompanyCreditsId: oc
    .route({
      method: 'PUT',
      path: '/V1/companyCredits/{id}',
      tags: ['companyCredits/{id}'],
      summary: 'companyCredits/{id}',
      description:
        'Update the following company credit attributes: credit currency, credit limit and setting to exceed credit.',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), creditLimit: CompanyCreditDataCreditLimitInterfaceSchema }))
    .output(CompanyCreditDataCreditLimitInterfaceSchema),
  putV1ConfigurableProductsVariation: oc
    .route({
      method: 'PUT',
      path: '/V1/configurable-products/variation',
      tags: ['configurable-products/variation'],
      summary: 'configurable-products/variation',
      description: 'Generate variation based on same product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        options: type(ConfigurableProductDataOptionInterfaceSchema).array(),
        product: CatalogDataProductInterfaceSchema,
      }),
    )
    .output(type(CatalogDataProductInterfaceSchema).array()),
  postV1ConfigurableProductsSkuChild: oc
    .route({
      method: 'POST',
      path: '/V1/configurable-products/{sku}/child',
      tags: ['configurable-products/{sku}/child'],
      summary: 'configurable-products/{sku}/child',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string'), childSku: type('string') }))
    .output(type('boolean')),
  getV1ConfigurableProductsSkuChildren: oc
    .route({
      method: 'GET',
      path: '/V1/configurable-products/{sku}/children',
      tags: ['configurable-products/{sku}/children'],
      summary: 'configurable-products/{sku}/children',
      description: 'Get all children for Configurable product',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string') }))
    .output(type(CatalogDataProductInterfaceSchema).array()),
  deleteV1ConfigurableProductsSkuChildrenChildSku: oc
    .route({
      method: 'DELETE',
      path: '/V1/configurable-products/{sku}/children/{childSku}',
      tags: ['configurable-products/{sku}/children/{childSku}'],
      summary: 'configurable-products/{sku}/children/{childSku}',
      description: 'Remove configurable product option',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string'), childSku: type('string') }))
    .output(type('boolean')),
  postV1ConfigurableProductsSkuOptions: oc
    .route({
      method: 'POST',
      path: '/V1/configurable-products/{sku}/options',
      tags: ['configurable-products/{sku}/options'],
      summary: 'configurable-products/{sku}/options',
      description: 'Save option',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string'), option: ConfigurableProductDataOptionInterfaceSchema }))
    .output(type('number.integer')),
  getV1ConfigurableProductsSkuOptionsAll: oc
    .route({
      method: 'GET',
      path: '/V1/configurable-products/{sku}/options/all',
      tags: ['configurable-products/{sku}/options/all'],
      summary: 'configurable-products/{sku}/options/all',
      description: 'Get all options for configurable product',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string') }))
    .output(type(ConfigurableProductDataOptionInterfaceSchema).array()),
  getV1ConfigurableProductsSkuOptionsId: oc
    .route({
      method: 'GET',
      path: '/V1/configurable-products/{sku}/options/{id}',
      tags: ['configurable-products/{sku}/options/{id}'],
      summary: 'configurable-products/{sku}/options/{id}',
      description: 'Get option for configurable product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConfigurableProductDataOptionInterfaceSchema),
  putV1ConfigurableProductsSkuOptionsId: oc
    .route({
      method: 'PUT',
      path: '/V1/configurable-products/{sku}/options/{id}',
      tags: ['configurable-products/{sku}/options/{id}'],
      summary: 'configurable-products/{sku}/options/{id}',
      description: 'Save option',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        id: type('string'),
        option: ConfigurableProductDataOptionInterfaceSchema,
      }),
    )
    .output(type('number.integer')),
  deleteV1ConfigurableProductsSkuOptionsId: oc
    .route({
      method: 'DELETE',
      path: '/V1/configurable-products/{sku}/options/{id}',
      tags: ['configurable-products/{sku}/options/{id}'],
      summary: 'configurable-products/{sku}/options/{id}',
      description: 'Remove option from configurable product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  postV1Coupons: oc
    .route({
      method: 'POST',
      path: '/V1/coupons',
      tags: ['coupons'],
      summary: 'coupons',
      description: 'Save a coupon.',
      successDescription: '200 Success.',
    })
    .input(type({ coupon: SalesRuleDataCouponInterfaceSchema }))
    .output(SalesRuleDataCouponInterfaceSchema),
  postV1CouponsDeleteByCodes: oc
    .route({
      method: 'POST',
      path: '/V1/coupons/deleteByCodes',
      tags: ['coupons/deleteByCodes'],
      summary: 'coupons/deleteByCodes',
      description: 'Delete coupon by coupon codes.',
      successDescription: '200 Success.',
    })
    .input(type({ codes: 'string[]', 'ignoreInvalidCoupons?': 'boolean' }))
    .output(SalesRuleDataCouponMassDeleteResultInterfaceSchema),
  postV1CouponsDeleteByIds: oc
    .route({
      method: 'POST',
      path: '/V1/coupons/deleteByIds',
      tags: ['coupons/deleteByIds'],
      summary: 'coupons/deleteByIds',
      description: 'Delete coupon by coupon ids.',
      successDescription: '200 Success.',
    })
    .input(type({ ids: 'number.integer[]', 'ignoreInvalidCoupons?': 'boolean' }))
    .output(SalesRuleDataCouponMassDeleteResultInterfaceSchema),
  postV1CouponsGenerate: oc
    .route({
      method: 'POST',
      path: '/V1/coupons/generate',
      tags: ['coupons/generate'],
      summary: 'coupons/generate',
      description: 'Generate coupon for a rule',
      successDescription: '200 Success.',
    })
    .input(type({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema }))
    .output(type('string[]')),
  getV1CouponsSearch: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesRuleDataCouponSearchResultInterfaceSchema),
  getV1CouponsCouponId: oc
    .route({
      method: 'GET',
      path: '/V1/coupons/{couponId}',
      tags: ['coupons/{couponId}'],
      summary: 'coupons/{couponId}',
      description: 'Get coupon by coupon id.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        couponId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesRuleDataCouponInterfaceSchema),
  putV1CouponsCouponId: oc
    .route({
      method: 'PUT',
      path: '/V1/coupons/{couponId}',
      tags: ['coupons/{couponId}'],
      summary: 'coupons/{couponId}',
      description: 'Save a coupon.',
      successDescription: '200 Success.',
    })
    .input(type({ couponId: type('string'), coupon: SalesRuleDataCouponInterfaceSchema }))
    .output(SalesRuleDataCouponInterfaceSchema),
  deleteV1CouponsCouponId: oc
    .route({
      method: 'DELETE',
      path: '/V1/coupons/{couponId}',
      tags: ['coupons/{couponId}'],
      summary: 'coupons/{couponId}',
      description: 'Delete coupon by coupon id.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        couponId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean').describe('true on success')),
  postV1Creditmemo: oc
    .route({
      method: 'POST',
      path: '/V1/creditmemo',
      tags: ['creditmemo'],
      summary: 'creditmemo',
      description: 'Performs persist operations for a specified credit memo.',
      successDescription: '200 Success.',
    })
    .input(type({ entity: SalesDataCreditmemoInterfaceSchema }))
    .output(SalesDataCreditmemoInterfaceSchema),
  postV1CreditmemoRefund: oc
    .route({
      method: 'POST',
      path: '/V1/creditmemo/refund',
      tags: ['creditmemo/refund'],
      summary: 'creditmemo/refund',
      description: 'Prepare creditmemo to refund and save it.',
      successDescription: '200 Success.',
    })
    .input(type({ creditmemo: SalesDataCreditmemoInterfaceSchema, 'offlineRequested?': 'boolean' }))
    .output(SalesDataCreditmemoInterfaceSchema),
  getV1CreditmemoId: oc
    .route({
      method: 'GET',
      path: '/V1/creditmemo/{id}',
      tags: ['creditmemo/{id}'],
      summary: 'creditmemo/{id}',
      description: 'Loads a specified credit memo.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataCreditmemoInterfaceSchema),
  putV1CreditmemoId: oc
    .route({
      method: 'PUT',
      path: '/V1/creditmemo/{id}',
      tags: ['creditmemo/{id}'],
      summary: 'creditmemo/{id}',
      description: 'Cancels a specified credit memo.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1CreditmemoIdComments: oc
    .route({
      method: 'GET',
      path: '/V1/creditmemo/{id}/comments',
      tags: ['creditmemo/{id}/comments'],
      summary: 'creditmemo/{id}/comments',
      description: 'Lists comments for a specified credit memo.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataCreditmemoCommentSearchResultInterfaceSchema),
  postV1CreditmemoIdComments: oc
    .route({
      method: 'POST',
      path: '/V1/creditmemo/{id}/comments',
      tags: ['creditmemo/{id}/comments'],
      summary: 'creditmemo/{id}/comments',
      description: 'Performs persist operations for a specified entity.',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), entity: SalesDataCreditmemoCommentInterfaceSchema }))
    .output(SalesDataCreditmemoCommentInterfaceSchema),
  postV1CreditmemoIdEmails: oc
    .route({
      method: 'POST',
      path: '/V1/creditmemo/{id}/emails',
      tags: ['creditmemo/{id}/emails'],
      summary: 'creditmemo/{id}/emails',
      description: 'Emails a user a specified credit memo.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1Creditmemos: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataCreditmemoSearchResultInterfaceSchema),
  postV1CustomerGroups: oc
    .route({
      method: 'POST',
      path: '/V1/customerGroups',
      tags: ['customerGroups'],
      summary: 'customerGroups',
      description: 'Save customer group.',
      successDescription: '200 Success.',
    })
    .input(type({ group: CustomerDataGroupInterfaceSchema }))
    .output(CustomerDataGroupInterfaceSchema),
  getV1CustomerGroupsDefault: oc
    .route({
      method: 'GET',
      path: '/V1/customerGroups/default',
      tags: ['customerGroups/default'],
      summary: 'customerGroups/default',
      description: 'Get default customer group.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'storeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomerDataGroupInterfaceSchema),
  putV1CustomerGroupsDefaultId: oc
    .route({
      method: 'PUT',
      path: '/V1/customerGroups/default/{id}',
      tags: ['customerGroups/default/{id}'],
      summary: 'customerGroups/default/{id}',
      description: 'Set system default customer group.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('number.integer')),
  getV1CustomerGroupsDefaultStoreId: oc
    .route({
      method: 'GET',
      path: '/V1/customerGroups/default/{storeId}',
      tags: ['customerGroups/default/{storeId}'],
      summary: 'customerGroups/default/{storeId}',
      description: 'Get default customer group.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        storeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomerDataGroupInterfaceSchema),
  getV1CustomerGroupsSearch: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomerDataGroupSearchResultsInterfaceSchema),
  getV1CustomerGroupsId: oc
    .route({
      method: 'GET',
      path: '/V1/customerGroups/{id}',
      tags: ['customerGroups/{id}'],
      summary: 'customerGroups/{id}',
      description: 'Get customer group by group ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomerDataGroupInterfaceSchema),
  putV1CustomerGroupsId: oc
    .route({
      method: 'PUT',
      path: '/V1/customerGroups/{id}',
      tags: ['customerGroups/{id}'],
      summary: 'customerGroups/{id}',
      description: 'Save customer group.',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), group: CustomerDataGroupInterfaceSchema }))
    .output(CustomerDataGroupInterfaceSchema),
  deleteV1CustomerGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/V1/customerGroups/{id}',
      tags: ['customerGroups/{id}'],
      summary: 'customerGroups/{id}',
      description: 'Delete customer group by ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean').describe('true on success')),
  getV1CustomerGroupsIdPermissions: oc
    .route({
      method: 'GET',
      path: '/V1/customerGroups/{id}/permissions',
      tags: ['customerGroups/{id}/permissions'],
      summary: 'customerGroups/{id}/permissions',
      description: 'Check if customer group can be deleted.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  postV1Customers: oc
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
      type({
        customer: CustomerDataCustomerInterfaceSchema,
        'password?': 'string',
        'redirectUrl?': 'string',
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema),
  getV1CustomersAddressesAddressId: oc
    .route({
      method: 'GET',
      path: '/V1/customers/addresses/{addressId}',
      tags: ['customers/addresses/{addressId}'],
      summary: 'customers/addresses/{addressId}',
      description: 'Retrieve customer address.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        addressId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomerDataAddressInterfaceSchema),
  postV1CustomersConfirm: oc
    .route({
      method: 'POST',
      path: '/V1/customers/confirm',
      tags: ['customers/confirm'],
      summary: 'customers/confirm',
      description: 'Resend confirmation email.',
      successDescription: '200 Success.',
    })
    .input(type({ email: 'string', 'redirectUrl?': 'string', websiteId: 'number.integer' }))
    .output(type('boolean').describe('true on success')),
  postV1CustomersIsEmailAvailable: oc
    .route({
      method: 'POST',
      path: '/V1/customers/isEmailAvailable',
      tags: ['customers/isEmailAvailable'],
      summary: 'customers/isEmailAvailable',
      description: 'Check if given email is associated with a customer account in given website.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        customerEmail: 'string',
        'websiteId?': type('number.integer').describe('If not set, will use the current websiteId'),
      }),
    )
    .output(type('boolean')),
  getV1CustomersMe: oc
    .route({
      method: 'GET',
      path: '/V1/customers/me',
      tags: ['customers/me'],
      summary: 'customers/me',
      description: 'Get customer by Customer ID.',
      successDescription: '200 Success.',
    })
    .output(CustomerDataCustomerInterfaceSchema),
  putV1CustomersMe: oc
    .route({
      method: 'PUT',
      path: '/V1/customers/me',
      tags: ['customers/me'],
      summary: 'customers/me',
      description: 'Create or update a customer.',
      successDescription: '200 Success.',
    })
    .input(type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' }))
    .output(CustomerDataCustomerInterfaceSchema),
  putV1CustomersMeActivate: oc
    .route({
      method: 'PUT',
      path: '/V1/customers/me/activate',
      tags: ['customers/me/activate'],
      summary: 'customers/me/activate',
      description: 'Activate a customer account using a key that was sent in a confirmation email.',
      successDescription: '200 Success.',
    })
    .input(type({ confirmationKey: 'string' }))
    .output(CustomerDataCustomerInterfaceSchema),
  getV1CustomersMeBillingAddress: oc
    .route({
      method: 'GET',
      path: '/V1/customers/me/billingAddress',
      tags: ['customers/me/billingAddress'],
      summary: 'customers/me/billingAddress',
      description: 'Retrieve default billing address for the given customerId.',
      successDescription: '200 Success.',
    })
    .output(CustomerDataAddressInterfaceSchema),
  putV1CustomersMePassword: oc
    .route({
      method: 'PUT',
      path: '/V1/customers/me/password',
      tags: ['customers/me/password'],
      summary: 'customers/me/password',
      description: 'Change customer password.',
      successDescription: '200 Success.',
    })
    .input(type({ currentPassword: 'string', newPassword: 'string' }))
    .output(type('boolean').describe('true on success')),
  getV1CustomersMeShippingAddress: oc
    .route({
      method: 'GET',
      path: '/V1/customers/me/shippingAddress',
      tags: ['customers/me/shippingAddress'],
      summary: 'customers/me/shippingAddress',
      description: 'Retrieve default shipping address for the given customerId.',
      successDescription: '200 Success.',
    })
    .output(CustomerDataAddressInterfaceSchema),
  putV1CustomersPassword: oc
    .route({
      method: 'PUT',
      path: '/V1/customers/password',
      tags: ['customers/password'],
      summary: 'customers/password',
      description: 'Send an email to the customer with a password reset link.',
      successDescription: '200 Success.',
    })
    .input(type({ email: 'string', template: 'string', 'websiteId?': 'number.integer' }))
    .output(type('boolean').describe('true on success')),
  postV1CustomersResetPassword: oc
    .route({
      method: 'POST',
      path: '/V1/customers/resetPassword',
      tags: ['customers/resetPassword'],
      summary: 'customers/resetPassword',
      description: 'Reset customer password.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        email: type('string').describe(
          'If empty value given then the customer will be matched by the RP token.',
        ),
        newPassword: 'string',
        resetToken: 'string',
      }),
    )
    .output(type('boolean').describe('true on success')),
  getV1CustomersSearch: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomerDataCustomerSearchResultsInterfaceSchema),
  putV1CustomersValidate: oc
    .route({
      method: 'PUT',
      path: '/V1/customers/validate',
      tags: ['customers/validate'],
      summary: 'customers/validate',
      description: 'Validate customer data.',
      successDescription: '200 Success.',
    })
    .input(type({ customer: CustomerDataCustomerInterfaceSchema }))
    .output(CustomerDataValidationResultsInterfaceSchema),
  getV1CustomersCustomerId: oc
    .route({
      method: 'GET',
      path: '/V1/customers/{customerId}',
      tags: ['customers/{customerId}'],
      summary: 'customers/{customerId}',
      description: 'Get customer by Customer ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema),
  putV1CustomersCustomerId: oc
    .route({
      method: 'PUT',
      path: '/V1/customers/{customerId}',
      tags: ['customers/{customerId}'],
      summary: 'customers/{customerId}',
      description: 'Create or update a customer.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        customerId: type('string'),
        customer: CustomerDataCustomerInterfaceSchema,
        'passwordHash?': type('string'),
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema),
  deleteV1CustomersCustomerId: oc
    .route({
      method: 'DELETE',
      path: '/V1/customers/{customerId}',
      tags: ['customers/{customerId}'],
      summary: 'customers/{customerId}',
      description: 'Delete customer by Customer ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean').describe('true on success')),
  getV1CustomersCustomerIdBillingAddress: oc
    .route({
      method: 'GET',
      path: '/V1/customers/{customerId}/billingAddress',
      tags: ['customers/{customerId}/billingAddress'],
      summary: 'customers/{customerId}/billingAddress',
      description: 'Retrieve default billing address for the given customerId.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomerDataAddressInterfaceSchema),
  postV1CustomersCustomerIdCarts: oc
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
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type('number.integer').describe(
        'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
      ),
    ),
  getV1CustomersCustomerIdConfirm: oc
    .route({
      method: 'GET',
      path: '/V1/customers/{customerId}/confirm',
      tags: ['customers/{customerId}/confirm'],
      summary: 'customers/{customerId}/confirm',
      description: 'Gets the account confirmation status.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('string')),
  getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkToken: oc
    .route({
      method: 'GET',
      path: '/V1/customers/{customerId}/password/resetLinkToken/{resetPasswordLinkToken}',
      tags: ['customers/{customerId}/password/resetLinkToken/{resetPasswordLinkToken}'],
      summary: 'customers/{customerId}/password/resetLinkToken/{resetPasswordLinkToken}',
      description: 'Check if password reset token is valid.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        resetPasswordLinkToken: type('string'),
      }),
    )
    .output(type('boolean').describe('True if the token is valid')),
  getV1CustomersCustomerIdPermissionsReadonly: oc
    .route({
      method: 'GET',
      path: '/V1/customers/{customerId}/permissions/readonly',
      tags: ['customers/{customerId}/permissions/readonly'],
      summary: 'customers/{customerId}/permissions/readonly',
      description: 'Check if customer can be deleted.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1CustomersCustomerIdShippingAddress: oc
    .route({
      method: 'GET',
      path: '/V1/customers/{customerId}/shippingAddress',
      tags: ['customers/{customerId}/shippingAddress'],
      summary: 'customers/{customerId}/shippingAddress',
      description: 'Retrieve default shipping address for the given customerId.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomerDataAddressInterfaceSchema),
  putV1CustomersEmailActivate: oc
    .route({
      method: 'PUT',
      path: '/V1/customers/{email}/activate',
      tags: ['customers/{email}/activate'],
      summary: 'customers/{email}/activate',
      description: 'Activate a customer account using a key that was sent in a confirmation email.',
      successDescription: '200 Success.',
    })
    .input(type({ email: type('string'), confirmationKey: type('string') }))
    .output(CustomerDataCustomerInterfaceSchema),
  getV1DirectoryCountries: oc
    .route({
      method: 'GET',
      path: '/V1/directory/countries',
      tags: ['directory/countries'],
      summary: 'directory/countries',
      description: 'Get all countries and regions information for the store.',
      successDescription: '200 Success.',
    })
    .output(type(DirectoryDataCountryInformationInterfaceSchema).array()),
  getV1DirectoryCountriesCountryId: oc
    .route({
      method: 'GET',
      path: '/V1/directory/countries/{countryId}',
      tags: ['directory/countries/{countryId}'],
      summary: 'directory/countries/{countryId}',
      description: 'Get country and region information for the store.',
      successDescription: '200 Success.',
    })
    .input(type({ countryId: type('string') }))
    .output(DirectoryDataCountryInformationInterfaceSchema),
  getV1DirectoryCurrency: oc
    .route({
      method: 'GET',
      path: '/V1/directory/currency',
      tags: ['directory/currency'],
      summary: 'directory/currency',
      description: 'Get currency information for the store.',
      successDescription: '200 Success.',
    })
    .output(DirectoryDataCurrencyInformationInterfaceSchema),
  postV1EavAttributeSets: oc
    .route({
      method: 'POST',
      path: '/V1/eav/attribute-sets',
      tags: ['eav/attribute-sets'],
      summary: 'eav/attribute-sets',
      description: 'Create attribute set from data',
      successDescription: '200 Success.',
    })
    .input(
      type({
        attributeSet: EavDataAttributeSetInterfaceSchema,
        entityTypeCode: 'string',
        skeletonId: 'number.integer',
      }),
    )
    .output(EavDataAttributeSetInterfaceSchema),
  getV1EavAttributeSetsList: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EavDataAttributeSetSearchResultsInterfaceSchema),
  getV1EavAttributeSetsAttributeSetId: oc
    .route({
      method: 'GET',
      path: '/V1/eav/attribute-sets/{attributeSetId}',
      tags: ['eav/attribute-sets/{attributeSetId}'],
      summary: 'eav/attribute-sets/{attributeSetId}',
      description: 'Retrieve attribute set information based on given ID',
      successDescription: '200 Success.',
    })
    .input(
      type({
        attributeSetId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EavDataAttributeSetInterfaceSchema),
  putV1EavAttributeSetsAttributeSetId: oc
    .route({
      method: 'PUT',
      path: '/V1/eav/attribute-sets/{attributeSetId}',
      tags: ['eav/attribute-sets/{attributeSetId}'],
      summary: 'eav/attribute-sets/{attributeSetId}',
      description: 'Save attribute set data',
      successDescription: '200 Success.',
    })
    .input(
      type({ attributeSetId: type('string'), attributeSet: EavDataAttributeSetInterfaceSchema }),
    )
    .output(EavDataAttributeSetInterfaceSchema),
  deleteV1EavAttributeSetsAttributeSetId: oc
    .route({
      method: 'DELETE',
      path: '/V1/eav/attribute-sets/{attributeSetId}',
      tags: ['eav/attribute-sets/{attributeSetId}'],
      summary: 'eav/attribute-sets/{attributeSetId}',
      description: 'Remove attribute set by given ID',
      successDescription: '200 Success.',
    })
    .input(
      type({
        attributeSetId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1GiftWrappings: oc
    .route({
      method: 'GET',
      path: '/V1/gift-wrappings',
      tags: ['gift-wrappings'],
      summary: 'gift-wrappings',
      description: 'Return list of gift wrapping data objects based on search criteria',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GiftWrappingDataWrappingSearchResultsInterfaceSchema),
  postV1GiftWrappings: oc
    .route({
      method: 'POST',
      path: '/V1/gift-wrappings',
      tags: ['gift-wrappings'],
      summary: 'gift-wrappings',
      description: 'Create/Update new gift wrapping with data object values',
      successDescription: '200 Success.',
    })
    .input(type({ data: GiftWrappingDataWrappingInterfaceSchema, 'storeId?': 'number.integer' }))
    .output(GiftWrappingDataWrappingInterfaceSchema),
  getV1GiftWrappingsId: oc
    .route({
      method: 'GET',
      path: '/V1/gift-wrappings/{id}',
      tags: ['gift-wrappings/{id}'],
      summary: 'gift-wrappings/{id}',
      description: 'Return data object for specified wrapping ID and store.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'storeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GiftWrappingDataWrappingInterfaceSchema),
  deleteV1GiftWrappingsId: oc
    .route({
      method: 'DELETE',
      path: '/V1/gift-wrappings/{id}',
      tags: ['gift-wrappings/{id}'],
      summary: 'gift-wrappings/{id}',
      description: 'Delete gift wrapping',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  putV1GiftWrappingsWrappingId: oc
    .route({
      method: 'PUT',
      path: '/V1/gift-wrappings/{wrappingId}',
      tags: ['gift-wrappings/{wrappingId}'],
      summary: 'gift-wrappings/{wrappingId}',
      description: 'Create/Update new gift wrapping with data object values',
      successDescription: '200 Success.',
    })
    .input(
      type({
        wrappingId: type('string'),
        data: GiftWrappingDataWrappingInterfaceSchema,
        'storeId?': type('number.integer'),
      }),
    )
    .output(GiftWrappingDataWrappingInterfaceSchema),
  postV1GiftregistryMineEstimateShippingMethods: oc
    .route({
      method: 'POST',
      path: '/V1/giftregistry/mine/estimate-shipping-methods',
      tags: ['giftregistry/mine/estimate-shipping-methods'],
      summary: 'giftregistry/mine/estimate-shipping-methods',
      description: 'Estimate shipping',
      successDescription: '200 Success.',
    })
    .input(type({ registryId: type('number.integer').describe('The estimate registry id') }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    ),
  postV1GuestCarts: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts',
      tags: ['guest-carts'],
      summary: 'guest-carts',
      description:
        'Enable an customer or guest user to create an empty cart and quote for an anonymous customer.',
      successDescription: '200 Success.',
    })
    .output(type('string').describe('Cart ID.')),
  getV1GuestCartsCartId: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}',
      tags: ['guest-carts/{cartId}'],
      summary: 'guest-carts/{cartId}',
      description: 'Enable a guest user to return information for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(QuoteDataCartInterfaceSchema),
  putV1GuestCartsCartId: oc
    .route({
      method: 'PUT',
      path: '/V1/guest-carts/{cartId}',
      tags: ['guest-carts/{cartId}'],
      summary: 'guest-carts/{cartId}',
      description: 'Assign a specified customer to a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        customerId: type('number.integer').describe('The customer ID.'),
        storeId: type('number.integer'),
      }),
    )
    .output(type('boolean')),
  getV1GuestCartsCartIdBillingAddress: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/billing-address',
      tags: ['guest-carts/{cartId}/billing-address'],
      summary: 'guest-carts/{cartId}/billing-address',
      description: 'Return the billing address for a specified quote.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(QuoteDataAddressInterfaceSchema),
  postV1GuestCartsCartIdBillingAddress: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/billing-address',
      tags: ['guest-carts/{cartId}/billing-address'],
      summary: 'guest-carts/{cartId}/billing-address',
      description: 'Assign a specified billing address to a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        address: QuoteDataAddressInterfaceSchema,
        'useForShipping?': type('boolean'),
      }),
    )
    .output(type('number.integer').describe('Address ID.')),
  postV1GuestCartsCartIdCheckoutFields: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/checkout-fields',
      tags: ['guest-carts/{cartId}/checkout-fields'],
      summary: 'guest-carts/{cartId}/checkout-fields',
      successStatus: 201,
    })
    .input(
      type({
        cartId: type('string'),
        serviceSelection: type(FrameworkAttributeInterfaceSchema).array(),
      }),
    ),
  putV1GuestCartsCartIdCollectTotals: oc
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
      type({
        cartId: type('string'),
        'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        'shippingCarrierCode?': type('string').describe('The carrier code.'),
        'shippingMethodCode?': type('string').describe('The shipping method code.'),
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema),
  putV1GuestCartsCartIdCollectionPointSearchRequest: oc
    .route({
      method: 'PUT',
      path: '/V1/guest-carts/{cartId}/collection-point/search-request',
      tags: ['guest-carts/{cartId}/collection-point/search-request'],
      summary: 'guest-carts/{cartId}/collection-point/search-request',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), countryId: type('string'), postcode: type('string') }))
    .output(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema),
  deleteV1GuestCartsCartIdCollectionPointSearchRequest: oc
    .route({
      method: 'DELETE',
      path: '/V1/guest-carts/{cartId}/collection-point/search-request',
      tags: ['guest-carts/{cartId}/collection-point/search-request'],
      summary: 'guest-carts/{cartId}/collection-point/search-request',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(type('boolean')),
  getV1GuestCartsCartIdCollectionPointSearchResult: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/collection-point/search-result',
      tags: ['guest-carts/{cartId}/collection-point/search-result'],
      summary: 'guest-carts/{cartId}/collection-point/search-result',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(type(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema).array()),
  postV1GuestCartsCartIdCollectionPointSelect: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/collection-point/select',
      tags: ['guest-carts/{cartId}/collection-point/select'],
      summary: 'guest-carts/{cartId}/collection-point/select',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), entityId: type('number.integer') }))
    .output(type('boolean')),
  getV1GuestCartsCartIdCoupons: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/coupons',
      tags: ['guest-carts/{cartId}/coupons'],
      summary: 'guest-carts/{cartId}/coupons',
      description: 'Return information for a coupon in a specified cart.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(type('string').describe('The coupon code data.')),
  deleteV1GuestCartsCartIdCoupons: oc
    .route({
      method: 'DELETE',
      path: '/V1/guest-carts/{cartId}/coupons',
      tags: ['guest-carts/{cartId}/coupons'],
      summary: 'guest-carts/{cartId}/coupons',
      description: 'Delete a coupon from a specified cart.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(type('boolean')),
  putV1GuestCartsCartIdCouponsCouponCode: oc
    .route({
      method: 'PUT',
      path: '/V1/guest-carts/{cartId}/coupons/{couponCode}',
      tags: ['guest-carts/{cartId}/coupons/{couponCode}'],
      summary: 'guest-carts/{cartId}/coupons/{couponCode}',
      description: 'Add a coupon by code to a specified cart.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), couponCode: type('string') }))
    .output(type('boolean')),
  postV1GuestCartsCartIdDeliveryOption: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/delivery-option',
      tags: ['guest-carts/{cartId}/delivery-option'],
      summary: 'guest-carts/{cartId}/delivery-option',
      description: 'Handle selected delivery option.',
      successStatus: 201,
    })
    .input(type({ cartId: type('string'), selectedOption: type('string') })),
  postV1GuestCartsCartIdEstimateShippingMethods: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/estimate-shipping-methods',
      tags: ['guest-carts/{cartId}/estimate-shipping-methods'],
      summary: 'guest-carts/{cartId}/estimate-shipping-methods',
      description: 'Estimate shipping by address and return list of available shipping methods',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), address: QuoteDataAddressInterfaceSchema }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema).array().describe('An array of shipping methods'),
    ),
  getV1GuestCartsCartIdGiftMessage: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/gift-message',
      tags: ['guest-carts/{cartId}/gift-message'],
      summary: 'guest-carts/{cartId}/gift-message',
      description: 'Return the gift message for a specified order.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(GiftMessageDataMessageInterfaceSchema),
  postV1GuestCartsCartIdGiftMessage: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/gift-message',
      tags: ['guest-carts/{cartId}/gift-message'],
      summary: 'guest-carts/{cartId}/gift-message',
      description: 'Set the gift message for an entire order.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(type('boolean')),
  getV1GuestCartsCartIdGiftMessageItemId: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/gift-message/{itemId}',
      tags: ['guest-carts/{cartId}/gift-message/{itemId}'],
      summary: 'guest-carts/{cartId}/gift-message/{itemId}',
      description: 'Return the gift message for a specified item in a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GiftMessageDataMessageInterfaceSchema),
  postV1GuestCartsCartIdGiftMessageItemId: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/gift-message/{itemId}',
      tags: ['guest-carts/{cartId}/gift-message/{itemId}'],
      summary: 'guest-carts/{cartId}/gift-message/{itemId}',
      description: 'Set the gift message for a specified item in a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  getV1GuestCartsCartIdItems: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/items',
      tags: ['guest-carts/{cartId}/items'],
      summary: 'guest-carts/{cartId}/items',
      description: 'List items that are assigned to a specified cart.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.')),
  postV1GuestCartsCartIdItems: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/items',
      tags: ['guest-carts/{cartId}/items'],
      summary: 'guest-carts/{cartId}/items',
      description: 'Add/update the specified cart item.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema),
  putV1GuestCartsCartIdItemsItemId: oc
    .route({
      method: 'PUT',
      path: '/V1/guest-carts/{cartId}/items/{itemId}',
      tags: ['guest-carts/{cartId}/items/{itemId}'],
      summary: 'guest-carts/{cartId}/items/{itemId}',
      description: 'Add/update the specified cart item.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        itemId: type('string'),
        cartItem: QuoteDataCartItemInterfaceSchema,
      }),
    )
    .output(QuoteDataCartItemInterfaceSchema),
  deleteV1GuestCartsCartIdItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/V1/guest-carts/{cartId}/items/{itemId}',
      tags: ['guest-carts/{cartId}/items/{itemId}'],
      summary: 'guest-carts/{cartId}/items/{itemId}',
      description: 'Remove the specified item from the specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  putV1GuestCartsCartIdOrder: oc
    .route({
      method: 'PUT',
      path: '/V1/guest-carts/{cartId}/order',
      tags: ['guest-carts/{cartId}/order'],
      summary: 'guest-carts/{cartId}/order',
      description: 'Place an order for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), 'paymentMethod?': QuoteDataPaymentInterfaceSchema }))
    .output(type('number.integer').describe('Order ID.')),
  getV1GuestCartsCartIdPaymentInformation: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/payment-information',
      tags: ['guest-carts/{cartId}/payment-information'],
      summary: 'guest-carts/{cartId}/payment-information',
      description: 'Get payment information',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema),
  postV1GuestCartsCartIdPaymentInformation: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/payment-information',
      tags: ['guest-carts/{cartId}/payment-information'],
      summary: 'guest-carts/{cartId}/payment-information',
      description: 'Set payment information and place order for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        email: type('string'),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.')),
  getV1GuestCartsCartIdPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/payment-methods',
      tags: ['guest-carts/{cartId}/payment-methods'],
      summary: 'guest-carts/{cartId}/payment-methods',
      description:
        'List available payment methods for a specified shopping cart. This call returns an array of objects, but detailed information about each object’s attributes might not be included.  See https://devdocs.magento.com/codelinks/attributes.html#GuestPaymentMethodManagementInterface to determine which call to use to get detailed information about all attributes for an object.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(
      type(QuoteDataPaymentMethodInterfaceSchema).array().describe('Array of payment methods.'),
    ),
  getV1GuestCartsCartIdSelectedPaymentMethod: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/selected-payment-method',
      tags: ['guest-carts/{cartId}/selected-payment-method'],
      summary: 'guest-carts/{cartId}/selected-payment-method',
      description: 'Return the payment method for a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(QuoteDataPaymentInterfaceSchema),
  putV1GuestCartsCartIdSelectedPaymentMethod: oc
    .route({
      method: 'PUT',
      path: '/V1/guest-carts/{cartId}/selected-payment-method',
      tags: ['guest-carts/{cartId}/selected-payment-method'],
      summary: 'guest-carts/{cartId}/selected-payment-method',
      description: 'Add a specified payment method to a specified shopping cart.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), method: QuoteDataPaymentInterfaceSchema }))
    .output(type('number.integer').describe('Payment method ID.')),
  postV1GuestCartsCartIdSetPaymentInformation: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/set-payment-information',
      tags: ['guest-carts/{cartId}/set-payment-information'],
      summary: 'guest-carts/{cartId}/set-payment-information',
      description: 'Set payment information for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        email: type('string'),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.')),
  postV1GuestCartsCartIdShippingInformation: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/shipping-information',
      tags: ['guest-carts/{cartId}/shipping-information'],
      summary: 'guest-carts/{cartId}/shipping-information',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema),
  getV1GuestCartsCartIdShippingMethods: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/shipping-methods',
      tags: ['guest-carts/{cartId}/shipping-methods'],
      summary: 'guest-carts/{cartId}/shipping-methods',
      description: 'List applicable shipping methods for a specified quote.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    ),
  getV1GuestCartsCartIdTotals: oc
    .route({
      method: 'GET',
      path: '/V1/guest-carts/{cartId}/totals',
      tags: ['guest-carts/{cartId}/totals'],
      summary: 'guest-carts/{cartId}/totals',
      description: 'Return quote totals data for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string') }))
    .output(QuoteDataTotalsInterfaceSchema),
  postV1GuestCartsCartIdTotalsInformation: oc
    .route({
      method: 'POST',
      path: '/V1/guest-carts/{cartId}/totals-information',
      tags: ['guest-carts/{cartId}/totals-information'],
      summary: 'guest-carts/{cartId}/totals-information',
      description: 'Calculate quote totals based on address and shipping method.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema),
  postV1GuestGiftregistryCartIdEstimateShippingMethods: oc
    .route({
      method: 'POST',
      path: '/V1/guest-giftregistry/{cartId}/estimate-shipping-methods',
      tags: ['guest-giftregistry/{cartId}/estimate-shipping-methods'],
      summary: 'guest-giftregistry/{cartId}/estimate-shipping-methods',
      description: 'Estimate shipping',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        registryId: type('number.integer').describe('The estimate registry id'),
      }),
    )
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    ),
  putV1HierarchyMoveId: oc
    .route({
      method: 'PUT',
      path: '/V1/hierarchy/move/{id}',
      tags: ['hierarchy/move/{id}'],
      summary: 'hierarchy/move/{id}',
      description: 'Moves teams and users within the company structure.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        newParentId: type('number.integer'),
      }),
    ),
  getV1HierarchyId: oc
    .route({
      method: 'GET',
      path: '/V1/hierarchy/{id}',
      tags: ['hierarchy/{id}'],
      summary: 'hierarchy/{id}',
      description: 'Returns the list of teams and company users in the company structure.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CompanyDataHierarchyInterfaceSchema).array()),
  postV1IntegrationAdminToken: oc
    .route({
      method: 'POST',
      path: '/V1/integration/admin/token',
      tags: ['integration/admin/token'],
      summary: 'integration/admin/token',
      description: 'Create access token for admin given the admin credentials.',
      successDescription: '200 Success.',
    })
    .input(type({ password: 'string', username: 'string' }))
    .output(type('string').describe('Token created')),
  postV1IntegrationCustomerToken: oc
    .route({
      method: 'POST',
      path: '/V1/integration/customer/token',
      tags: ['integration/customer/token'],
      summary: 'integration/customer/token',
      description: 'Create access token for admin given the customer credentials.',
      successDescription: '200 Success.',
    })
    .input(type({ password: 'string', username: 'string' }))
    .output(type('string').describe('Token created')),
  postV1InvoiceInvoiceIdRefund: oc
    .route({
      method: 'POST',
      path: '/V1/invoice/{invoiceId}/refund',
      tags: ['invoice/{invoiceId}/refund'],
      summary: 'invoice/{invoiceId}/refund',
      description: 'Create refund for invoice',
      successDescription: '200 Success.',
    })
    .input(
      type({
        invoiceId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'appendComment?': type('boolean'),
        'arguments?': SalesDataCreditmemoCreationArgumentsInterfaceSchema,
        'comment?': SalesDataCreditmemoCommentCreationInterfaceSchema,
        'isOnline?': type('boolean'),
        'items?': type(SalesDataCreditmemoItemCreationInterfaceSchema).array(),
        'notify?': type('boolean'),
      }),
    )
    .output(type('number.integer')),
  getV1Invoices: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataInvoiceSearchResultInterfaceSchema),
  postV1Invoices: oc
    .route({
      method: 'POST',
      path: '/V1/invoices/',
      tags: ['invoices/'],
      summary: 'invoices/',
      description: 'Performs persist operations for a specified invoice.',
      successDescription: '200 Success.',
    })
    .input(type({ entity: SalesDataInvoiceInterfaceSchema }))
    .output(SalesDataInvoiceInterfaceSchema),
  postV1InvoicesComments: oc
    .route({
      method: 'POST',
      path: '/V1/invoices/comments',
      tags: ['invoices/comments'],
      summary: 'invoices/comments',
      description: 'Performs persist operations for a specified invoice comment.',
      successDescription: '200 Success.',
    })
    .input(type({ entity: SalesDataInvoiceCommentInterfaceSchema }))
    .output(SalesDataInvoiceCommentInterfaceSchema),
  getV1InvoicesId: oc
    .route({
      method: 'GET',
      path: '/V1/invoices/{id}',
      tags: ['invoices/{id}'],
      summary: 'invoices/{id}',
      description: 'Loads a specified invoice.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataInvoiceInterfaceSchema),
  postV1InvoicesIdCapture: oc
    .route({
      method: 'POST',
      path: '/V1/invoices/{id}/capture',
      tags: ['invoices/{id}/capture'],
      summary: 'invoices/{id}/capture',
      description: 'Sets invoice capture.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('string')),
  getV1InvoicesIdComments: oc
    .route({
      method: 'GET',
      path: '/V1/invoices/{id}/comments',
      tags: ['invoices/{id}/comments'],
      summary: 'invoices/{id}/comments',
      description: 'Lists comments for a specified invoice.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataInvoiceCommentSearchResultInterfaceSchema),
  postV1InvoicesIdEmails: oc
    .route({
      method: 'POST',
      path: '/V1/invoices/{id}/emails',
      tags: ['invoices/{id}/emails'],
      summary: 'invoices/{id}/emails',
      description: 'Emails a user a specified invoice.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  postV1InvoicesIdVoid: oc
    .route({
      method: 'POST',
      path: '/V1/invoices/{id}/void',
      tags: ['invoices/{id}/void'],
      summary: 'invoices/{id}/void',
      description: 'Voids a specified invoice.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1Modules: oc
    .route({
      method: 'GET',
      path: '/V1/modules',
      tags: ['modules'],
      summary: 'modules',
      description: 'Returns an array of enabled modules',
      successDescription: '200 Success.',
    })
    .output(type('string[]')),
  getV1NegotiableCartsCartIdBillingAddress: oc
    .route({
      method: 'GET',
      path: '/V1/negotiable-carts/{cartId}/billing-address',
      tags: ['negotiable-carts/{cartId}/billing-address'],
      summary: 'negotiable-carts/{cartId}/billing-address',
      description: 'Returns the billing address for a specified quote.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(QuoteDataAddressInterfaceSchema),
  postV1NegotiableCartsCartIdBillingAddress: oc
    .route({
      method: 'POST',
      path: '/V1/negotiable-carts/{cartId}/billing-address',
      tags: ['negotiable-carts/{cartId}/billing-address'],
      summary: 'negotiable-carts/{cartId}/billing-address',
      description: 'Assigns a specified billing address to a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        address: QuoteDataAddressInterfaceSchema,
        'useForShipping?': type('boolean'),
      }),
    )
    .output(type('number.integer').describe('Address ID.')),
  deleteV1NegotiableCartsCartIdCoupons: oc
    .route({
      method: 'DELETE',
      path: '/V1/negotiable-carts/{cartId}/coupons',
      tags: ['negotiable-carts/{cartId}/coupons'],
      summary: 'negotiable-carts/{cartId}/coupons',
      description: 'Deletes a coupon from a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  putV1NegotiableCartsCartIdCouponsCouponCode: oc
    .route({
      method: 'PUT',
      path: '/V1/negotiable-carts/{cartId}/coupons/{couponCode}',
      tags: ['negotiable-carts/{cartId}/coupons/{couponCode}'],
      summary: 'negotiable-carts/{cartId}/coupons/{couponCode}',
      description: 'Adds a coupon by code to a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        couponCode: type('string'),
      }),
    )
    .output(type('boolean')),
  postV1NegotiableCartsCartIdEstimateShippingMethods: oc
    .route({
      method: 'POST',
      path: '/V1/negotiable-carts/{cartId}/estimate-shipping-methods',
      tags: ['negotiable-carts/{cartId}/estimate-shipping-methods'],
      summary: 'negotiable-carts/{cartId}/estimate-shipping-methods',
      description: 'Estimate shipping by address and return list of available shipping methods',
      successDescription: '200 Success.',
    })
    .input(type({ cartId: type('string'), address: QuoteDataAddressInterfaceSchema }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema).array().describe('An array of shipping methods'),
    ),
  postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressId: oc
    .route({
      method: 'POST',
      path: '/V1/negotiable-carts/{cartId}/estimate-shipping-methods-by-address-id',
      tags: ['negotiable-carts/{cartId}/estimate-shipping-methods-by-address-id'],
      summary: 'negotiable-carts/{cartId}/estimate-shipping-methods-by-address-id',
      description: 'Estimate shipping',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        addressId: type('number.integer').describe('The estimate address id'),
      }),
    )
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    ),
  postV1NegotiableCartsCartIdGiftCards: oc
    .route({
      method: 'POST',
      path: '/V1/negotiable-carts/{cartId}/giftCards',
      tags: ['negotiable-carts/{cartId}/giftCards'],
      summary: 'negotiable-carts/{cartId}/giftCards',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  deleteV1NegotiableCartsCartIdGiftCardsGiftCardCode: oc
    .route({
      method: 'DELETE',
      path: '/V1/negotiable-carts/{cartId}/giftCards/{giftCardCode}',
      tags: ['negotiable-carts/{cartId}/giftCards/{giftCardCode}'],
      summary: 'negotiable-carts/{cartId}/giftCards/{giftCardCode}',
      description: 'Remove GiftCard Account entity',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        giftCardCode: type('string'),
      }),
    )
    .output(type('boolean')),
  getV1NegotiableCartsCartIdPaymentInformation: oc
    .route({
      method: 'GET',
      path: '/V1/negotiable-carts/{cartId}/payment-information',
      tags: ['negotiable-carts/{cartId}/payment-information'],
      summary: 'negotiable-carts/{cartId}/payment-information',
      description: 'Get payment information',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema),
  postV1NegotiableCartsCartIdPaymentInformation: oc
    .route({
      method: 'POST',
      path: '/V1/negotiable-carts/{cartId}/payment-information',
      tags: ['negotiable-carts/{cartId}/payment-information'],
      summary: 'negotiable-carts/{cartId}/payment-information',
      description: 'Set payment information and place order for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.')),
  postV1NegotiableCartsCartIdSetPaymentInformation: oc
    .route({
      method: 'POST',
      path: '/V1/negotiable-carts/{cartId}/set-payment-information',
      tags: ['negotiable-carts/{cartId}/set-payment-information'],
      summary: 'negotiable-carts/{cartId}/set-payment-information',
      description: 'Set payment information for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.')),
  postV1NegotiableCartsCartIdShippingInformation: oc
    .route({
      method: 'POST',
      path: '/V1/negotiable-carts/{cartId}/shipping-information',
      tags: ['negotiable-carts/{cartId}/shipping-information'],
      summary: 'negotiable-carts/{cartId}/shipping-information',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema),
  getV1NegotiableCartsCartIdTotals: oc
    .route({
      method: 'GET',
      path: '/V1/negotiable-carts/{cartId}/totals',
      tags: ['negotiable-carts/{cartId}/totals'],
      summary: 'negotiable-carts/{cartId}/totals',
      description: 'Returns quote totals data for a specified cart.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema),
  getV1NegotiableQuoteAttachmentContent: oc
    .route({
      method: 'GET',
      path: '/V1/negotiableQuote/attachmentContent',
      tags: ['negotiableQuote/attachmentContent'],
      summary: 'negotiableQuote/attachmentContent',
      description: 'Returns content for one or more files attached on the quote comment.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        attachmentIds: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ),
        ),
      }),
    )
    .output(type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array()),
  postV1NegotiableQuoteDecline: oc
    .route({
      method: 'POST',
      path: '/V1/negotiableQuote/decline',
      tags: ['negotiableQuote/decline'],
      summary: 'negotiableQuote/decline',
      description:
        'Decline the B2B quote. All custom pricing will be removed from this quote. The buyer will be able to place an order using their standard catalog prices and discounts.',
      successDescription: '200 Success.',
    })
    .input(type({ quoteId: 'number.integer', reason: 'string' }))
    .output(type('boolean')),
  postV1NegotiableQuotePricesUpdated: oc
    .route({
      method: 'POST',
      path: '/V1/negotiableQuote/pricesUpdated',
      tags: ['negotiableQuote/pricesUpdated'],
      summary: 'negotiableQuote/pricesUpdated',
      description:
        "Refreshes item prices, taxes, discounts, cart rules in the negotiable quote as per the latest changes in the catalog / shared catalog and in the price rules. Depending on the negotiable quote state and totals, all or just some of quote numbers will be recalculated. 'Update Prices' parameter forces refresh on any quote that is not locked for admin user, including the quotes with a negotiated price. The request can be applied to one or more quotes at the same time.",
      successDescription: '200 Success.',
    })
    .input(type({ quoteIds: 'number.integer[]' }))
    .output(type('boolean')),
  postV1NegotiableQuoteRequest: oc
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
      type({
        'comment?': 'string',
        'files?': type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array(),
        quoteId: 'number.integer',
        quoteName: 'string',
      }),
    )
    .output(type('boolean')),
  postV1NegotiableQuoteSubmitToCustomer: oc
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
      type({
        'comment?': 'string',
        'files?': type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array(),
        quoteId: 'number.integer',
      }),
    )
    .output(type('boolean')),
  putV1NegotiableQuoteQuoteId: oc
    .route({
      method: 'PUT',
      path: '/V1/negotiableQuote/{quoteId}',
      tags: ['negotiableQuote/{quoteId}'],
      summary: 'negotiableQuote/{quoteId}',
      description: 'Save quote',
    })
    .input(type({ quoteId: type('string'), quote: QuoteDataCartInterfaceSchema })),
  getV1NegotiableQuoteQuoteIdComments: oc
    .route({
      method: 'GET',
      path: '/V1/negotiableQuote/{quoteId}/comments',
      tags: ['negotiableQuote/{quoteId}/comments'],
      summary: 'negotiableQuote/{quoteId}/comments',
      description: 'Returns comments for a specified negotiable quote.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        quoteId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(NegotiableQuoteDataCommentInterfaceSchema)
        .array()
        .describe('An array of quote comments.'),
    ),
  putV1NegotiableQuoteQuoteIdShippingMethod: oc
    .route({
      method: 'PUT',
      path: '/V1/negotiableQuote/{quoteId}/shippingMethod',
      tags: ['negotiableQuote/{quoteId}/shippingMethod'],
      summary: 'negotiableQuote/{quoteId}/shippingMethod',
      description: 'Updates the shipping method on a negotiable quote.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        quoteId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        shippingMethod: type('string').describe('The shipping method code.'),
      }),
    )
    .output(type('boolean')),
  postV1OrderOrderIdInvoice: oc
    .route({
      method: 'POST',
      path: '/V1/order/{orderId}/invoice',
      tags: ['order/{orderId}/invoice'],
      summary: 'order/{orderId}/invoice',
      successDescription: '200 Success.',
    })
    .input(
      type({
        orderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'appendComment?': type('boolean'),
        'arguments?': SalesDataInvoiceCreationArgumentsInterfaceSchema,
        'capture?': type('boolean'),
        'comment?': SalesDataInvoiceCommentCreationInterfaceSchema,
        'items?': type(SalesDataInvoiceItemCreationInterfaceSchema).array(),
        'notify?': type('boolean'),
      }),
    )
    .output(type('number.integer')),
  postV1OrderOrderIdRefund: oc
    .route({
      method: 'POST',
      path: '/V1/order/{orderId}/refund',
      tags: ['order/{orderId}/refund'],
      summary: 'order/{orderId}/refund',
      description: 'Create offline refund for order',
      successDescription: '200 Success.',
    })
    .input(
      type({
        orderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'appendComment?': type('boolean'),
        'arguments?': SalesDataCreditmemoCreationArgumentsInterfaceSchema,
        'comment?': SalesDataCreditmemoCommentCreationInterfaceSchema,
        'items?': type(SalesDataCreditmemoItemCreationInterfaceSchema).array(),
        'notify?': type('boolean'),
      }),
    )
    .output(type('number.integer')),
  postV1OrderOrderIdShip: oc
    .route({
      method: 'POST',
      path: '/V1/order/{orderId}/ship',
      tags: ['order/{orderId}/ship'],
      summary: 'order/{orderId}/ship',
      description: 'Creates new Shipment for given Order.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        orderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'appendComment?': type('boolean'),
        'arguments?': SalesDataShipmentCreationArgumentsInterfaceSchema,
        'comment?': SalesDataShipmentCommentCreationInterfaceSchema,
        'items?': type(SalesDataShipmentItemCreationInterfaceSchema).array(),
        'notify?': type('boolean'),
        'packages?': type(SalesDataShipmentPackageCreationInterfaceSchema).array(),
        'tracks?': type(SalesDataShipmentTrackCreationInterfaceSchema).array(),
      }),
    )
    .output(type('number.integer').describe('Id of created Shipment.')),
  getV1Orders: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataOrderSearchResultInterfaceSchema),
  postV1Orders: oc
    .route({
      method: 'POST',
      path: '/V1/orders/',
      tags: ['orders/'],
      summary: 'orders/',
      description: 'Performs persist operations for a specified order.',
      successDescription: '200 Success.',
    })
    .input(type({ entity: SalesDataOrderInterfaceSchema }))
    .output(SalesDataOrderInterfaceSchema),
  putV1OrdersCreate: oc
    .route({
      method: 'PUT',
      path: '/V1/orders/create',
      tags: ['orders/create'],
      summary: 'orders/create',
      description: 'Performs persist operations for a specified order.',
      successDescription: '200 Success.',
    })
    .input(type({ entity: SalesDataOrderInterfaceSchema }))
    .output(SalesDataOrderInterfaceSchema),
  getV1OrdersItems: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataOrderItemSearchResultInterfaceSchema),
  getV1OrdersItemsId: oc
    .route({
      method: 'GET',
      path: '/V1/orders/items/{id}',
      tags: ['orders/items/{id}'],
      summary: 'orders/items/{id}',
      description: 'Loads a specified order item.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataOrderItemInterfaceSchema),
  getV1OrdersId: oc
    .route({
      method: 'GET',
      path: '/V1/orders/{id}',
      tags: ['orders/{id}'],
      summary: 'orders/{id}',
      description: 'Loads a specified order.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataOrderInterfaceSchema),
  postV1OrdersIdCancel: oc
    .route({
      method: 'POST',
      path: '/V1/orders/{id}/cancel',
      tags: ['orders/{id}/cancel'],
      summary: 'orders/{id}/cancel',
      description: 'Cancels a specified order.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1OrdersIdComments: oc
    .route({
      method: 'GET',
      path: '/V1/orders/{id}/comments',
      tags: ['orders/{id}/comments'],
      summary: 'orders/{id}/comments',
      description: 'Lists comments for a specified order.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataOrderStatusHistorySearchResultInterfaceSchema),
  postV1OrdersIdComments: oc
    .route({
      method: 'POST',
      path: '/V1/orders/{id}/comments',
      tags: ['orders/{id}/comments'],
      summary: 'orders/{id}/comments',
      description: 'Adds a comment to a specified order.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        statusHistory: SalesDataOrderStatusHistoryInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  postV1OrdersIdEmails: oc
    .route({
      method: 'POST',
      path: '/V1/orders/{id}/emails',
      tags: ['orders/{id}/emails'],
      summary: 'orders/{id}/emails',
      description: 'Emails a user a specified order.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  postV1OrdersIdHold: oc
    .route({
      method: 'POST',
      path: '/V1/orders/{id}/hold',
      tags: ['orders/{id}/hold'],
      summary: 'orders/{id}/hold',
      description: 'Holds a specified order.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1OrdersIdStatuses: oc
    .route({
      method: 'GET',
      path: '/V1/orders/{id}/statuses',
      tags: ['orders/{id}/statuses'],
      summary: 'orders/{id}/statuses',
      description: 'Gets the status for a specified order.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('string').describe('Order status.')),
  postV1OrdersIdUnhold: oc
    .route({
      method: 'POST',
      path: '/V1/orders/{id}/unhold',
      tags: ['orders/{id}/unhold'],
      summary: 'orders/{id}/unhold',
      description: 'Releases a specified order from hold status.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  putV1OrdersParentId: oc
    .route({
      method: 'PUT',
      path: '/V1/orders/{parent_id}',
      tags: ['orders/{parent_id}'],
      summary: 'orders/{parent_id}',
      description: 'Performs persist operations for a specified order address.',
      successDescription: '200 Success.',
    })
    .input(type({ parent_id: type('string'), entity: SalesDataOrderAddressInterfaceSchema }))
    .output(SalesDataOrderAddressInterfaceSchema),
  getV1Products: oc
    .route({
      method: 'GET',
      path: '/V1/products',
      tags: ['products'],
      summary: 'products',
      description: 'Get product list',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogDataProductSearchResultsInterfaceSchema),
  postV1Products: oc
    .route({
      method: 'POST',
      path: '/V1/products',
      tags: ['products'],
      summary: 'products',
      description: 'Create product',
      successDescription: '200 Success.',
    })
    .input(type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' }))
    .output(CatalogDataProductInterfaceSchema),
  getV1ProductsRenderInfo: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        storeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        currencyCode: type('string'),
      }),
    )
    .output(CatalogDataProductRenderSearchResultsInterfaceSchema),
  postV1ProductsAttributeSets: oc
    .route({
      method: 'POST',
      path: '/V1/products/attribute-sets',
      tags: ['products/attribute-sets'],
      summary: 'products/attribute-sets',
      description: 'Create attribute set from data',
      successDescription: '200 Success.',
    })
    .input(type({ attributeSet: EavDataAttributeSetInterfaceSchema, skeletonId: 'number.integer' }))
    .output(EavDataAttributeSetInterfaceSchema),
  postV1ProductsAttributeSetsAttributes: oc
    .route({
      method: 'POST',
      path: '/V1/products/attribute-sets/attributes',
      tags: ['products/attribute-sets/attributes'],
      summary: 'products/attribute-sets/attributes',
      description: 'Assign attribute to attribute set',
      successDescription: '200 Success.',
    })
    .input(
      type({
        attributeCode: 'string',
        attributeGroupId: 'number.integer',
        attributeSetId: 'number.integer',
        sortOrder: 'number.integer',
      }),
    )
    .output(type('number.integer')),
  postV1ProductsAttributeSetsGroups: oc
    .route({
      method: 'POST',
      path: '/V1/products/attribute-sets/groups',
      tags: ['products/attribute-sets/groups'],
      summary: 'products/attribute-sets/groups',
      description: 'Save attribute group',
      successDescription: '200 Success.',
    })
    .input(type({ group: EavDataAttributeGroupInterfaceSchema }))
    .output(EavDataAttributeGroupInterfaceSchema),
  getV1ProductsAttributeSetsGroupsList: oc
    .route({
      method: 'GET',
      path: '/V1/products/attribute-sets/groups/list',
      tags: ['products/attribute-sets/groups/list'],
      summary: 'products/attribute-sets/groups/list',
      description: 'Retrieve list of attribute groups',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EavDataAttributeGroupSearchResultsInterfaceSchema),
  deleteV1ProductsAttributeSetsGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/attribute-sets/groups/{groupId}',
      tags: ['products/attribute-sets/groups/{groupId}'],
      summary: 'products/attribute-sets/groups/{groupId}',
      description: 'Remove attribute group by id',
      successDescription: '200 Success.',
    })
    .input(
      type({
        groupId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1ProductsAttributeSetsSetsList: oc
    .route({
      method: 'GET',
      path: '/V1/products/attribute-sets/sets/list',
      tags: ['products/attribute-sets/sets/list'],
      summary: 'products/attribute-sets/sets/list',
      description: 'Retrieve list of Attribute Sets',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EavDataAttributeSetSearchResultsInterfaceSchema),
  getV1ProductsAttributeSetsAttributeSetId: oc
    .route({
      method: 'GET',
      path: '/V1/products/attribute-sets/{attributeSetId}',
      tags: ['products/attribute-sets/{attributeSetId}'],
      summary: 'products/attribute-sets/{attributeSetId}',
      description: 'Retrieve attribute set information based on given ID',
      successDescription: '200 Success.',
    })
    .input(
      type({
        attributeSetId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EavDataAttributeSetInterfaceSchema),
  putV1ProductsAttributeSetsAttributeSetId: oc
    .route({
      method: 'PUT',
      path: '/V1/products/attribute-sets/{attributeSetId}',
      tags: ['products/attribute-sets/{attributeSetId}'],
      summary: 'products/attribute-sets/{attributeSetId}',
      description: 'Save attribute set data',
      successDescription: '200 Success.',
    })
    .input(
      type({ attributeSetId: type('string'), attributeSet: EavDataAttributeSetInterfaceSchema }),
    )
    .output(EavDataAttributeSetInterfaceSchema),
  deleteV1ProductsAttributeSetsAttributeSetId: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/attribute-sets/{attributeSetId}',
      tags: ['products/attribute-sets/{attributeSetId}'],
      summary: 'products/attribute-sets/{attributeSetId}',
      description: 'Remove attribute set by given ID',
      successDescription: '200 Success.',
    })
    .input(
      type({
        attributeSetId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1ProductsAttributeSetsAttributeSetIdAttributes: oc
    .route({
      method: 'GET',
      path: '/V1/products/attribute-sets/{attributeSetId}/attributes',
      tags: ['products/attribute-sets/{attributeSetId}/attributes'],
      summary: 'products/attribute-sets/{attributeSetId}/attributes',
      description: 'Retrieve related attributes based on given attribute set ID',
      successDescription: '200 Success.',
    })
    .input(type({ attributeSetId: type('string') }))
    .output(type(CatalogDataProductAttributeInterfaceSchema).array()),
  deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCode: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/attribute-sets/{attributeSetId}/attributes/{attributeCode}',
      tags: ['products/attribute-sets/{attributeSetId}/attributes/{attributeCode}'],
      summary: 'products/attribute-sets/{attributeSetId}/attributes/{attributeCode}',
      description: 'Remove attribute from attribute set',
      successDescription: '200 Success.',
    })
    .input(type({ attributeSetId: type('string'), attributeCode: type('string') }))
    .output(type('boolean')),
  putV1ProductsAttributeSetsAttributeSetIdGroups: oc
    .route({
      method: 'PUT',
      path: '/V1/products/attribute-sets/{attributeSetId}/groups',
      tags: ['products/attribute-sets/{attributeSetId}/groups'],
      summary: 'products/attribute-sets/{attributeSetId}/groups',
      description: 'Save attribute group',
      successDescription: '200 Success.',
    })
    .input(type({ attributeSetId: type('string'), group: EavDataAttributeGroupInterfaceSchema }))
    .output(EavDataAttributeGroupInterfaceSchema),
  getV1ProductsAttributes: oc
    .route({
      method: 'GET',
      path: '/V1/products/attributes',
      tags: ['products/attributes'],
      summary: 'products/attributes',
      description: 'Retrieve all attributes for entity type',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogDataProductAttributeSearchResultsInterfaceSchema),
  postV1ProductsAttributes: oc
    .route({
      method: 'POST',
      path: '/V1/products/attributes',
      tags: ['products/attributes'],
      summary: 'products/attributes',
      description: 'Save attribute data',
      successDescription: '200 Success.',
    })
    .input(type({ attribute: CatalogDataProductAttributeInterfaceSchema }))
    .output(CatalogDataProductAttributeInterfaceSchema),
  getV1ProductsAttributesTypes: oc
    .route({
      method: 'GET',
      path: '/V1/products/attributes/types',
      tags: ['products/attributes/types'],
      summary: 'products/attributes/types',
      description: 'Retrieve list of product attribute types',
      successDescription: '200 Success.',
    })
    .output(type(CatalogDataProductAttributeTypeInterfaceSchema).array()),
  getV1ProductsAttributesAttributeCode: oc
    .route({
      method: 'GET',
      path: '/V1/products/attributes/{attributeCode}',
      tags: ['products/attributes/{attributeCode}'],
      summary: 'products/attributes/{attributeCode}',
      description: 'Retrieve specific attribute',
      successDescription: '200 Success.',
    })
    .input(type({ attributeCode: type('string') }))
    .output(CatalogDataProductAttributeInterfaceSchema),
  putV1ProductsAttributesAttributeCode: oc
    .route({
      method: 'PUT',
      path: '/V1/products/attributes/{attributeCode}',
      tags: ['products/attributes/{attributeCode}'],
      summary: 'products/attributes/{attributeCode}',
      description: 'Save attribute data',
      successDescription: '200 Success.',
    })
    .input(
      type({
        attributeCode: type('string'),
        attribute: CatalogDataProductAttributeInterfaceSchema,
      }),
    )
    .output(CatalogDataProductAttributeInterfaceSchema),
  deleteV1ProductsAttributesAttributeCode: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/attributes/{attributeCode}',
      tags: ['products/attributes/{attributeCode}'],
      summary: 'products/attributes/{attributeCode}',
      description: 'Delete Attribute by id',
      successDescription: '200 Success.',
    })
    .input(type({ attributeCode: type('string') }))
    .output(type('boolean')),
  getV1ProductsAttributesAttributeCodeOptions: oc
    .route({
      method: 'GET',
      path: '/V1/products/attributes/{attributeCode}/options',
      tags: ['products/attributes/{attributeCode}/options'],
      summary: 'products/attributes/{attributeCode}/options',
      description: 'Retrieve list of attribute options',
      successDescription: '200 Success.',
    })
    .input(type({ attributeCode: type('string') }))
    .output(type(EavDataAttributeOptionInterfaceSchema).array()),
  postV1ProductsAttributesAttributeCodeOptions: oc
    .route({
      method: 'POST',
      path: '/V1/products/attributes/{attributeCode}/options',
      tags: ['products/attributes/{attributeCode}/options'],
      summary: 'products/attributes/{attributeCode}/options',
      description: 'Add option to attribute',
      successDescription: '200 Success.',
    })
    .input(type({ attributeCode: type('string'), option: EavDataAttributeOptionInterfaceSchema }))
    .output(type('boolean')),
  deleteV1ProductsAttributesAttributeCodeOptionsOptionId: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/attributes/{attributeCode}/options/{optionId}',
      tags: ['products/attributes/{attributeCode}/options/{optionId}'],
      summary: 'products/attributes/{attributeCode}/options/{optionId}',
      description: 'Delete option from attribute',
      successDescription: '200 Success.',
    })
    .input(type({ attributeCode: type('string'), optionId: type('string') }))
    .output(type('boolean')),
  postV1ProductsBasePrices: oc
    .route({
      method: 'POST',
      path: '/V1/products/base-prices',
      tags: ['products/base-prices'],
      summary: 'products/base-prices',
      description:
        'Add or update product prices. Input item should correspond \\Magento\\Catalog\\Api\\Data\\CostInterface. If any items will have invalid price, store id or sku, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
      successDescription: '200 Success.',
    })
    .input(type({ prices: type(CatalogDataBasePriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
  postV1ProductsBasePricesInformation: oc
    .route({
      method: 'POST',
      path: '/V1/products/base-prices-information',
      tags: ['products/base-prices-information'],
      summary: 'products/base-prices-information',
      description:
        'Return product prices. In case of at least one of skus is not found exception will be thrown.',
      successDescription: '200 Success.',
    })
    .input(type({ skus: 'string[]' }))
    .output(type(CatalogDataBasePriceInterfaceSchema).array()),
  postV1ProductsCost: oc
    .route({
      method: 'POST',
      path: '/V1/products/cost',
      tags: ['products/cost'],
      summary: 'products/cost',
      description:
        'Add or update product cost. Input item should correspond to \\Magento\\Catalog\\Api\\Data\\CostInterface. If any items will have invalid cost, store id or sku, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
      successDescription: '200 Success.',
    })
    .input(type({ prices: type(CatalogDataCostInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
  postV1ProductsCostDelete: oc
    .route({
      method: 'POST',
      path: '/V1/products/cost-delete',
      tags: ['products/cost-delete'],
      summary: 'products/cost-delete',
      description:
        'Delete product cost. In case of at least one of skus is not found exception will be thrown. If error occurred during the delete exception will be thrown.',
      successDescription: '200 Success.',
    })
    .input(type({ skus: 'string[]' }))
    .output(type('boolean').describe('Will return True if deleted.')),
  postV1ProductsCostInformation: oc
    .route({
      method: 'POST',
      path: '/V1/products/cost-information',
      tags: ['products/cost-information'],
      summary: 'products/cost-information',
      description:
        'Return product prices. In case of at least one of skus is not found exception will be thrown.',
      successDescription: '200 Success.',
    })
    .input(type({ skus: 'string[]' }))
    .output(type(CatalogDataCostInterfaceSchema).array()),
  deleteV1ProductsDownloadableLinksSamplesId: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/downloadable-links/samples/{id}',
      tags: ['products/downloadable-links/samples/{id}'],
      summary: 'products/downloadable-links/samples/{id}',
      description: 'Delete downloadable sample',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  deleteV1ProductsDownloadableLinksId: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/downloadable-links/{id}',
      tags: ['products/downloadable-links/{id}'],
      summary: 'products/downloadable-links/{id}',
      description: 'Delete downloadable link',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1ProductsLinksTypes: oc
    .route({
      method: 'GET',
      path: '/V1/products/links/types',
      tags: ['products/links/types'],
      summary: 'products/links/types',
      description: 'Retrieve information about available product link types',
      successDescription: '200 Success.',
    })
    .output(type(CatalogDataProductLinkTypeInterfaceSchema).array()),
  getV1ProductsLinksTypeAttributes: oc
    .route({
      method: 'GET',
      path: '/V1/products/links/{type}/attributes',
      tags: ['products/links/{type}/attributes'],
      summary: 'products/links/{type}/attributes',
      description: 'Provide a list of the product link type attributes',
      successDescription: '200 Success.',
    })
    .input(type({ type: type('string') }))
    .output(type(CatalogDataProductLinkAttributeInterfaceSchema).array()),
  getV1ProductsMediaTypesAttributeSetName: oc
    .route({
      method: 'GET',
      path: '/V1/products/media/types/{attributeSetName}',
      tags: ['products/media/types/{attributeSetName}'],
      summary: 'products/media/types/{attributeSetName}',
      description:
        'Retrieve the list of media attributes (fronted input type is media_image) assigned to the given attribute set.',
      successDescription: '200 Success.',
    })
    .input(type({ attributeSetName: type('string') }))
    .output(
      type(CatalogDataProductAttributeInterfaceSchema).array().describe('list of media attributes'),
    ),
  postV1ProductsOptions: oc
    .route({
      method: 'POST',
      path: '/V1/products/options',
      tags: ['products/options'],
      summary: 'products/options',
      description: 'Save Custom Option',
      successDescription: '200 Success.',
    })
    .input(type({ option: CatalogDataProductCustomOptionInterfaceSchema }))
    .output(CatalogDataProductCustomOptionInterfaceSchema),
  getV1ProductsOptionsTypes: oc
    .route({
      method: 'GET',
      path: '/V1/products/options/types',
      tags: ['products/options/types'],
      summary: 'products/options/types',
      description: 'Get custom option types',
      successDescription: '200 Success.',
    })
    .output(type(CatalogDataProductCustomOptionTypeInterfaceSchema).array()),
  putV1ProductsOptionsOptionId: oc
    .route({
      method: 'PUT',
      path: '/V1/products/options/{optionId}',
      tags: ['products/options/{optionId}'],
      summary: 'products/options/{optionId}',
      description: 'Save Custom Option',
      successDescription: '200 Success.',
    })
    .input(
      type({ optionId: type('string'), option: CatalogDataProductCustomOptionInterfaceSchema }),
    )
    .output(CatalogDataProductCustomOptionInterfaceSchema),
  postV1ProductsSpecialPrice: oc
    .route({
      method: 'POST',
      path: '/V1/products/special-price',
      tags: ['products/special-price'],
      summary: 'products/special-price',
      description:
        "Add or update product's special price. If any items will have invalid price, store id, sku or dates, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.",
      successDescription: '200 Success.',
    })
    .input(type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
  postV1ProductsSpecialPriceDelete: oc
    .route({
      method: 'POST',
      path: '/V1/products/special-price-delete',
      tags: ['products/special-price-delete'],
      summary: 'products/special-price-delete',
      description:
        "Delete product's special price. If any items will have invalid price, store id, sku or dates, they will be marked as failed and excluded from delete list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the delete exception will be thrown.",
      successDescription: '200 Success.',
    })
    .input(type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
  postV1ProductsSpecialPriceInformation: oc
    .route({
      method: 'POST',
      path: '/V1/products/special-price-information',
      tags: ['products/special-price-information'],
      summary: 'products/special-price-information',
      description:
        "Return product's special price. In case of at least one of skus is not found exception will be thrown.",
      successDescription: '200 Success.',
    })
    .input(type({ skus: 'string[]' }))
    .output(type(CatalogDataSpecialPriceInterfaceSchema).array()),
  postV1ProductsTierPrices: oc
    .route({
      method: 'POST',
      path: '/V1/products/tier-prices',
      tags: ['products/tier-prices'],
      summary: 'products/tier-prices',
      description:
        'Add or update product prices. If any items will have invalid price, price type, website id, sku, customer group or quantity, they will be marked as failed and excluded from update list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
      successDescription: '200 Success.',
    })
    .input(type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
  putV1ProductsTierPrices: oc
    .route({
      method: 'PUT',
      path: '/V1/products/tier-prices',
      tags: ['products/tier-prices'],
      summary: 'products/tier-prices',
      description:
        'Remove existing tier prices and replace them with the new ones. If any items will have invalid price, price type, website id, sku, customer group or quantity, they will be marked as failed and excluded from replace list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
      successDescription: '200 Success.',
    })
    .input(type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
  postV1ProductsTierPricesDelete: oc
    .route({
      method: 'POST',
      path: '/V1/products/tier-prices-delete',
      tags: ['products/tier-prices-delete'],
      summary: 'products/tier-prices-delete',
      description:
        'Delete product tier prices. If any items will have invalid price, price type, website id, sku, customer group or quantity, they will be marked as failed and excluded from delete list and \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface[] with problem description will be returned. If there were no failed items during update empty array will be returned. If error occurred during the update exception will be thrown.',
      successDescription: '200 Success.',
    })
    .input(type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array()),
  postV1ProductsTierPricesInformation: oc
    .route({
      method: 'POST',
      path: '/V1/products/tier-prices-information',
      tags: ['products/tier-prices-information'],
      summary: 'products/tier-prices-information',
      description:
        'Return product prices. In case of at least one of skus is not found exception will be thrown.',
      successDescription: '200 Success.',
    })
    .input(type({ skus: 'string[]' }))
    .output(type(CatalogDataTierPriceInterfaceSchema).array()),
  getV1ProductsTypes: oc
    .route({
      method: 'GET',
      path: '/V1/products/types',
      tags: ['products/types'],
      summary: 'products/types',
      description: 'Retrieve available product types',
      successDescription: '200 Success.',
    })
    .output(type(CatalogDataProductTypeInterfaceSchema).array()),
  putV1ProductsProductSkuStockItemsItemId: oc
    .route({
      method: 'PUT',
      path: '/V1/products/{productSku}/stockItems/{itemId}',
      tags: ['products/{productSku}/stockItems/{itemId}'],
      summary: 'products/{productSku}/stockItems/{itemId}',
      successDescription: '200 Success.',
    })
    .input(
      type({
        productSku: type('string'),
        itemId: type('string'),
        stockItem: CatalogInventoryDataStockItemInterfaceSchema,
      }),
    )
    .output(type('number.integer')),
  getV1ProductsSku: oc
    .route({
      method: 'GET',
      path: '/V1/products/{sku}',
      tags: ['products/{sku}'],
      summary: 'products/{sku}',
      description: 'Get info about product by product SKU',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        'editMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'storeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'forceReload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CatalogDataProductInterfaceSchema),
  putV1ProductsSku: oc
    .route({
      method: 'PUT',
      path: '/V1/products/{sku}',
      tags: ['products/{sku}'],
      summary: 'products/{sku}',
      description: 'Create product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        product: CatalogDataProductInterfaceSchema,
        'saveOptions?': type('boolean'),
      }),
    )
    .output(CatalogDataProductInterfaceSchema),
  deleteV1ProductsSku: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/{sku}',
      tags: ['products/{sku}'],
      summary: 'products/{sku}',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string') }))
    .output(type('boolean').describe('Will returned True if deleted')),
  getV1ProductsSkuDownloadableLinks: oc
    .route({
      method: 'GET',
      path: '/V1/products/{sku}/downloadable-links',
      tags: ['products/{sku}/downloadable-links'],
      summary: 'products/{sku}/downloadable-links',
      description: 'List of links with associated samples',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string') }))
    .output(type(DownloadableDataLinkInterfaceSchema).array()),
  postV1ProductsSkuDownloadableLinks: oc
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
      type({
        sku: type('string'),
        'isGlobalScopeContent?': type('boolean'),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    )
    .output(type('number.integer')),
  getV1ProductsSkuDownloadableLinksSamples: oc
    .route({
      method: 'GET',
      path: '/V1/products/{sku}/downloadable-links/samples',
      tags: ['products/{sku}/downloadable-links/samples'],
      summary: 'products/{sku}/downloadable-links/samples',
      description: 'List of samples for downloadable product',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string') }))
    .output(type(DownloadableDataSampleInterfaceSchema).array()),
  postV1ProductsSkuDownloadableLinksSamples: oc
    .route({
      method: 'POST',
      path: '/V1/products/{sku}/downloadable-links/samples',
      tags: ['products/{sku}/downloadable-links/samples'],
      summary: 'products/{sku}/downloadable-links/samples',
      description: 'Update downloadable sample of the given product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        'isGlobalScopeContent?': type('boolean'),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    )
    .output(type('number.integer')),
  putV1ProductsSkuDownloadableLinksSamplesId: oc
    .route({
      method: 'PUT',
      path: '/V1/products/{sku}/downloadable-links/samples/{id}',
      tags: ['products/{sku}/downloadable-links/samples/{id}'],
      summary: 'products/{sku}/downloadable-links/samples/{id}',
      description: 'Update downloadable sample of the given product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        id: type('string'),
        'isGlobalScopeContent?': type('boolean'),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    )
    .output(type('number.integer')),
  putV1ProductsSkuDownloadableLinksId: oc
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
      type({
        sku: type('string'),
        id: type('string'),
        'isGlobalScopeContent?': type('boolean'),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    )
    .output(type('number.integer')),
  getV1ProductsSkuGroupPricesCustomerGroupIdTiers: oc
    .route({
      method: 'GET',
      path: '/V1/products/{sku}/group-prices/{customerGroupId}/tiers',
      tags: ['products/{sku}/group-prices/{customerGroupId}/tiers'],
      summary: 'products/{sku}/group-prices/{customerGroupId}/tiers',
      description: 'Get tier price of product',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string'), customerGroupId: type('string') }))
    .output(type(CatalogDataProductTierPriceInterfaceSchema).array()),
  deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQty: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/{sku}/group-prices/{customerGroupId}/tiers/{qty}',
      tags: ['products/{sku}/group-prices/{customerGroupId}/tiers/{qty}'],
      summary: 'products/{sku}/group-prices/{customerGroupId}/tiers/{qty}',
      description: 'Remove tier price from product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        customerGroupId: type('string'),
        qty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type('boolean')),
  postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePrice: oc
    .route({
      method: 'POST',
      path: '/V1/products/{sku}/group-prices/{customerGroupId}/tiers/{qty}/price/{price}',
      tags: ['products/{sku}/group-prices/{customerGroupId}/tiers/{qty}/price/{price}'],
      summary: 'products/{sku}/group-prices/{customerGroupId}/tiers/{qty}/price/{price}',
      description: 'Create tier price for product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        customerGroupId: type('string'),
        price: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        qty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type('boolean')),
  postV1ProductsSkuLinks: oc
    .route({
      method: 'POST',
      path: '/V1/products/{sku}/links',
      tags: ['products/{sku}/links'],
      summary: 'products/{sku}/links',
      description: 'Assign a product link to another product',
      successDescription: '200 Success.',
    })
    .input(
      type({ sku: type('string'), items: type(CatalogDataProductLinkInterfaceSchema).array() }),
    )
    .output(type('boolean')),
  putV1ProductsSkuLinks: oc
    .route({
      method: 'PUT',
      path: '/V1/products/{sku}/links',
      tags: ['products/{sku}/links'],
      summary: 'products/{sku}/links',
      description: 'Save product link',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string'), entity: CatalogDataProductLinkInterfaceSchema }))
    .output(type('boolean')),
  getV1ProductsSkuLinksType: oc
    .route({
      method: 'GET',
      path: '/V1/products/{sku}/links/{type}',
      tags: ['products/{sku}/links/{type}'],
      summary: 'products/{sku}/links/{type}',
      description: 'Provide the list of links for a specific product',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string'), type: type('string') }))
    .output(type(CatalogDataProductLinkInterfaceSchema).array()),
  deleteV1ProductsSkuLinksTypeLinkedProductSku: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/{sku}/links/{type}/{linkedProductSku}',
      tags: ['products/{sku}/links/{type}/{linkedProductSku}'],
      summary: 'products/{sku}/links/{type}/{linkedProductSku}',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string'), type: type('string'), linkedProductSku: type('string') }))
    .output(type('boolean')),
  getV1ProductsSkuMedia: oc
    .route({
      method: 'GET',
      path: '/V1/products/{sku}/media',
      tags: ['products/{sku}/media'],
      summary: 'products/{sku}/media',
      description: 'Retrieve the list of gallery entries associated with given product',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string') }))
    .output(type(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema).array()),
  postV1ProductsSkuMedia: oc
    .route({
      method: 'POST',
      path: '/V1/products/{sku}/media',
      tags: ['products/{sku}/media'],
      summary: 'products/{sku}/media',
      description: 'Create new gallery entry',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('gallery entry ID')),
  getV1ProductsSkuMediaEntryId: oc
    .route({
      method: 'GET',
      path: '/V1/products/{sku}/media/{entryId}',
      tags: ['products/{sku}/media/{entryId}'],
      summary: 'products/{sku}/media/{entryId}',
      description: 'Return information about gallery entry',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        entryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema),
  putV1ProductsSkuMediaEntryId: oc
    .route({
      method: 'PUT',
      path: '/V1/products/{sku}/media/{entryId}',
      tags: ['products/{sku}/media/{entryId}'],
      summary: 'products/{sku}/media/{entryId}',
      description: 'Update gallery entry',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        entryId: type('string'),
        entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  deleteV1ProductsSkuMediaEntryId: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/{sku}/media/{entryId}',
      tags: ['products/{sku}/media/{entryId}'],
      summary: 'products/{sku}/media/{entryId}',
      description: 'Remove gallery entry',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        entryId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1ProductsSkuOptions: oc
    .route({
      method: 'GET',
      path: '/V1/products/{sku}/options',
      tags: ['products/{sku}/options'],
      summary: 'products/{sku}/options',
      description: 'Get the list of custom options for a specific product',
      successDescription: '200 Success.',
    })
    .input(type({ sku: type('string') }))
    .output(type(CatalogDataProductCustomOptionInterfaceSchema).array()),
  getV1ProductsSkuOptionsOptionId: oc
    .route({
      method: 'GET',
      path: '/V1/products/{sku}/options/{optionId}',
      tags: ['products/{sku}/options/{optionId}'],
      summary: 'products/{sku}/options/{optionId}',
      description: 'Get custom option for a specific product',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogDataProductCustomOptionInterfaceSchema),
  deleteV1ProductsSkuOptionsOptionId: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/{sku}/options/{optionId}',
      tags: ['products/{sku}/options/{optionId}'],
      summary: 'products/{sku}/options/{optionId}',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        optionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  postV1ProductsSkuWebsites: oc
    .route({
      method: 'POST',
      path: '/V1/products/{sku}/websites',
      tags: ['products/{sku}/websites'],
      summary: 'products/{sku}/websites',
      description: 'Assign a product to the website',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema,
      }),
    )
    .output(
      type('boolean').describe('will returned True if website successfully assigned to product'),
    ),
  putV1ProductsSkuWebsites: oc
    .route({
      method: 'PUT',
      path: '/V1/products/{sku}/websites',
      tags: ['products/{sku}/websites'],
      summary: 'products/{sku}/websites',
      description: 'Assign a product to the website',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema,
      }),
    )
    .output(
      type('boolean').describe('will returned True if website successfully assigned to product'),
    ),
  deleteV1ProductsSkuWebsitesWebsiteId: oc
    .route({
      method: 'DELETE',
      path: '/V1/products/{sku}/websites/{websiteId}',
      tags: ['products/{sku}/websites/{websiteId}'],
      summary: 'products/{sku}/websites/{websiteId}',
      description: 'Remove the website assignment from the product by product sku',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sku: type('string'),
        websiteId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type('boolean').describe(
        'will returned True if website successfully unassigned from product',
      ),
    ),
  postV1RequisitionLists: oc
    .route({
      method: 'POST',
      path: '/V1/requisition_lists',
      tags: ['requisition_lists'],
      summary: 'requisition_lists',
      description: 'Save Requisition List',
      successDescription: '200 Success.',
    })
    .input(type({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }))
    .output(RequisitionListDataRequisitionListInterfaceSchema),
  getV1Returns: oc
    .route({
      method: 'GET',
      path: '/V1/returns',
      tags: ['returns'],
      summary: 'returns',
      description: 'Return list of rma data objects based on search criteria',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RmaDataRmaSearchResultInterfaceSchema),
  postV1Returns: oc
    .route({
      method: 'POST',
      path: '/V1/returns',
      tags: ['returns'],
      summary: 'returns',
      description: 'Save RMA',
      successDescription: '200 Success.',
    })
    .input(type({ rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(RmaDataRmaInterfaceSchema),
  getV1ReturnsId: oc
    .route({
      method: 'GET',
      path: '/V1/returns/{id}',
      tags: ['returns/{id}'],
      summary: 'returns/{id}',
      description: 'Return data object for specified RMA id',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RmaDataRmaInterfaceSchema),
  putV1ReturnsId: oc
    .route({
      method: 'PUT',
      path: '/V1/returns/{id}',
      tags: ['returns/{id}'],
      summary: 'returns/{id}',
      description: 'Save RMA',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(RmaDataRmaInterfaceSchema),
  deleteV1ReturnsId: oc
    .route({
      method: 'DELETE',
      path: '/V1/returns/{id}',
      tags: ['returns/{id}'],
      summary: 'returns/{id}',
      description: 'Delete RMA',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(type('boolean')),
  getV1ReturnsIdComments: oc
    .route({
      method: 'GET',
      path: '/V1/returns/{id}/comments',
      tags: ['returns/{id}/comments'],
      summary: 'returns/{id}/comments',
      description: 'Comments list',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RmaDataCommentSearchResultInterfaceSchema),
  postV1ReturnsIdComments: oc
    .route({
      method: 'POST',
      path: '/V1/returns/{id}/comments',
      tags: ['returns/{id}/comments'],
      summary: 'returns/{id}/comments',
      description: 'Add comment',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), data: RmaDataCommentInterfaceSchema }))
    .output(type('boolean')),
  getV1ReturnsIdLabels: oc
    .route({
      method: 'GET',
      path: '/V1/returns/{id}/labels',
      tags: ['returns/{id}/labels'],
      summary: 'returns/{id}/labels',
      description: 'Get shipping label int the PDF format',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('string')),
  getV1ReturnsIdTrackingNumbers: oc
    .route({
      method: 'GET',
      path: '/V1/returns/{id}/tracking-numbers',
      tags: ['returns/{id}/tracking-numbers'],
      summary: 'returns/{id}/tracking-numbers',
      description: 'Get track list',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RmaDataTrackSearchResultInterfaceSchema),
  postV1ReturnsIdTrackingNumbers: oc
    .route({
      method: 'POST',
      path: '/V1/returns/{id}/tracking-numbers',
      tags: ['returns/{id}/tracking-numbers'],
      summary: 'returns/{id}/tracking-numbers',
      description: 'Add track',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        track: RmaDataTrackInterfaceSchema,
      }),
    )
    .output(type('boolean')),
  deleteV1ReturnsIdTrackingNumbersTrackId: oc
    .route({
      method: 'DELETE',
      path: '/V1/returns/{id}/tracking-numbers/{trackId}',
      tags: ['returns/{id}/tracking-numbers/{trackId}'],
      summary: 'returns/{id}/tracking-numbers/{trackId}',
      description: 'Remove track by id',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        trackId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1ReturnsAttributeMetadata: oc
    .route({
      method: 'GET',
      path: '/V1/returnsAttributeMetadata',
      tags: ['returnsAttributeMetadata'],
      summary: 'returnsAttributeMetadata',
      description: 'Get all attribute metadata.',
      successDescription: '200 Success.',
    })
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
  getV1ReturnsAttributeMetadataCustom: oc
    .route({
      method: 'GET',
      path: '/V1/returnsAttributeMetadata/custom',
      tags: ['returnsAttributeMetadata/custom'],
      summary: 'returnsAttributeMetadata/custom',
      description: "Get custom attribute metadata for the given Data object's attribute set",
      successDescription: '200 Success.',
    })
    .input(type({ 'dataObjectClassName?': type('string') }))
    .output(type(FrameworkMetadataObjectInterfaceSchema).array()),
  getV1ReturnsAttributeMetadataFormFormCode: oc
    .route({
      method: 'GET',
      path: '/V1/returnsAttributeMetadata/form/{formCode}',
      tags: ['returnsAttributeMetadata/form/{formCode}'],
      summary: 'returnsAttributeMetadata/form/{formCode}',
      description: 'Retrieve all attributes filtered by form code',
      successDescription: '200 Success.',
    })
    .input(type({ formCode: type('string') }))
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array()),
  getV1ReturnsAttributeMetadataAttributeCode: oc
    .route({
      method: 'GET',
      path: '/V1/returnsAttributeMetadata/{attributeCode}',
      tags: ['returnsAttributeMetadata/{attributeCode}'],
      summary: 'returnsAttributeMetadata/{attributeCode}',
      description: 'Retrieve attribute metadata.',
      successDescription: '200 Success.',
    })
    .input(type({ attributeCode: type('string') }))
    .output(CustomerDataAttributeMetadataInterfaceSchema),
  postV1RewardMineUseReward: oc
    .route({
      method: 'POST',
      path: '/V1/reward/mine/use-reward',
      tags: ['reward/mine/use-reward'],
      summary: 'reward/mine/use-reward',
      description: 'Set reward points to quote',
      successDescription: '200 Success.',
    })
    .output(type('boolean')),
  postV1SalesRules: oc
    .route({
      method: 'POST',
      path: '/V1/salesRules',
      tags: ['salesRules'],
      summary: 'salesRules',
      description: 'Save sales rule.',
      successDescription: '200 Success.',
    })
    .input(type({ rule: SalesRuleDataRuleInterfaceSchema }))
    .output(SalesRuleDataRuleInterfaceSchema),
  getV1SalesRulesSearch: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesRuleDataRuleSearchResultInterfaceSchema),
  getV1SalesRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/V1/salesRules/{ruleId}',
      tags: ['salesRules/{ruleId}'],
      summary: 'salesRules/{ruleId}',
      description: 'Get rule by ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        ruleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesRuleDataRuleInterfaceSchema),
  putV1SalesRulesRuleId: oc
    .route({
      method: 'PUT',
      path: '/V1/salesRules/{ruleId}',
      tags: ['salesRules/{ruleId}'],
      summary: 'salesRules/{ruleId}',
      description: 'Save sales rule.',
      successDescription: '200 Success.',
    })
    .input(type({ ruleId: type('string'), rule: SalesRuleDataRuleInterfaceSchema }))
    .output(SalesRuleDataRuleInterfaceSchema),
  deleteV1SalesRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/V1/salesRules/{ruleId}',
      tags: ['salesRules/{ruleId}'],
      summary: 'salesRules/{ruleId}',
      description: 'Delete rule by ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        ruleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean').describe('true on success')),
  getV1Search: oc
    .route({
      method: 'GET',
      path: '/V1/search',
      tags: ['search'],
      summary: 'search',
      description: 'Make Full Text Search and return found Documents',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[requestName]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(FrameworkSearchSearchResultInterfaceSchema),
  postV1SharedCatalog: oc
    .route({
      method: 'POST',
      path: '/V1/sharedCatalog',
      tags: ['sharedCatalog'],
      summary: 'sharedCatalog',
      description: 'Create or update Shared Catalog service.',
      successDescription: '200 Success.',
    })
    .input(type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }))
    .output(type('number.integer')),
  getV1SharedCatalog: oc
    .route({
      method: 'GET',
      path: '/V1/sharedCatalog/',
      tags: ['sharedCatalog/'],
      summary: 'sharedCatalog/',
      description: 'Return the list of shared catalogs and basic properties for each catalog.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SharedCatalogDataSearchResultsInterfaceSchema),
  putV1SharedCatalogId: oc
    .route({
      method: 'PUT',
      path: '/V1/sharedCatalog/{id}',
      tags: ['sharedCatalog/{id}'],
      summary: 'sharedCatalog/{id}',
      description: 'Create or update Shared Catalog service.',
      successDescription: '200 Success.',
    })
    .input(
      type({ id: type('string'), sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
    )
    .output(type('number.integer')),
  postV1SharedCatalogIdAssignCategories: oc
    .route({
      method: 'POST',
      path: '/V1/sharedCatalog/{id}/assignCategories',
      tags: ['sharedCatalog/{id}/assignCategories'],
      summary: 'sharedCatalog/{id}/assignCategories',
      description: 'Add categories into the shared catalog.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        categories: type(CatalogDataCategoryInterfaceSchema).array(),
      }),
    )
    .output(type('boolean').describe('true on success')),
  postV1SharedCatalogIdAssignProducts: oc
    .route({
      method: 'POST',
      path: '/V1/sharedCatalog/{id}/assignProducts',
      tags: ['sharedCatalog/{id}/assignProducts'],
      summary: 'sharedCatalog/{id}/assignProducts',
      description: 'Add products into the shared catalog.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        products: type(CatalogDataProductInterfaceSchema).array(),
      }),
    )
    .output(type('boolean').describe('true on success')),
  getV1SharedCatalogIdCategories: oc
    .route({
      method: 'GET',
      path: '/V1/sharedCatalog/{id}/categories',
      tags: ['sharedCatalog/{id}/categories'],
      summary: 'sharedCatalog/{id}/categories',
      description: 'Return the list of categories in the selected shared catalog.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('number.integer[]')),
  getV1SharedCatalogIdProducts: oc
    .route({
      method: 'GET',
      path: '/V1/sharedCatalog/{id}/products',
      tags: ['sharedCatalog/{id}/products'],
      summary: 'sharedCatalog/{id}/products',
      description: 'Return the list of product SKUs in the selected shared catalog.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('string[]')),
  postV1SharedCatalogIdUnassignCategories: oc
    .route({
      method: 'POST',
      path: '/V1/sharedCatalog/{id}/unassignCategories',
      tags: ['sharedCatalog/{id}/unassignCategories'],
      summary: 'sharedCatalog/{id}/unassignCategories',
      description: 'Remove the specified categories from the shared catalog.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        categories: type(CatalogDataCategoryInterfaceSchema).array(),
      }),
    )
    .output(type('boolean').describe('true on success')),
  postV1SharedCatalogIdUnassignProducts: oc
    .route({
      method: 'POST',
      path: '/V1/sharedCatalog/{id}/unassignProducts',
      tags: ['sharedCatalog/{id}/unassignProducts'],
      summary: 'sharedCatalog/{id}/unassignProducts',
      description: 'Remove the specified products from the shared catalog.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        products: type(CatalogDataProductInterfaceSchema).array(),
      }),
    )
    .output(type('boolean').describe('true on success')),
  getV1SharedCatalogSharedCatalogId: oc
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
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SharedCatalogDataSharedCatalogInterfaceSchema),
  deleteV1SharedCatalogSharedCatalogId: oc
    .route({
      method: 'DELETE',
      path: '/V1/sharedCatalog/{sharedCatalogId}',
      tags: ['sharedCatalog/{sharedCatalogId}'],
      summary: 'sharedCatalog/{sharedCatalogId}',
      description: 'Delete a shared catalog by ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean').describe('true on success')),
  postV1SharedCatalogSharedCatalogIdAssignCompanies: oc
    .route({
      method: 'POST',
      path: '/V1/sharedCatalog/{sharedCatalogId}/assignCompanies',
      tags: ['sharedCatalog/{sharedCatalogId}/assignCompanies'],
      summary: 'sharedCatalog/{sharedCatalogId}/assignCompanies',
      description: 'Assign companies to a shared catalog.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        companies: type(CompanyDataCompanyInterfaceSchema).array(),
      }),
    )
    .output(type('boolean')),
  getV1SharedCatalogSharedCatalogIdCompanies: oc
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
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('string')),
  postV1SharedCatalogSharedCatalogIdUnassignCompanies: oc
    .route({
      method: 'POST',
      path: '/V1/sharedCatalog/{sharedCatalogId}/unassignCompanies',
      tags: ['sharedCatalog/{sharedCatalogId}/unassignCompanies'],
      summary: 'sharedCatalog/{sharedCatalogId}/unassignCompanies',
      description: 'Unassign companies from a shared catalog.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        sharedCatalogId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        companies: type(CompanyDataCompanyInterfaceSchema).array(),
      }),
    )
    .output(type('boolean')),
  postV1Shipment: oc
    .route({
      method: 'POST',
      path: '/V1/shipment/',
      tags: ['shipment/'],
      summary: 'shipment/',
      description: 'Performs persist operations for a specified shipment.',
      successDescription: '200 Success.',
    })
    .input(type({ entity: SalesDataShipmentInterfaceSchema }))
    .output(SalesDataShipmentInterfaceSchema),
  postV1ShipmentTrack: oc
    .route({
      method: 'POST',
      path: '/V1/shipment/track',
      tags: ['shipment/track'],
      summary: 'shipment/track',
      description: 'Performs persist operations for a specified shipment track.',
      successDescription: '200 Success.',
    })
    .input(type({ entity: SalesDataShipmentTrackInterfaceSchema }))
    .output(SalesDataShipmentTrackInterfaceSchema),
  deleteV1ShipmentTrackId: oc
    .route({
      method: 'DELETE',
      path: '/V1/shipment/track/{id}',
      tags: ['shipment/track/{id}'],
      summary: 'shipment/track/{id}',
      description: 'Deletes a specified shipment track by ID.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1ShipmentId: oc
    .route({
      method: 'GET',
      path: '/V1/shipment/{id}',
      tags: ['shipment/{id}'],
      summary: 'shipment/{id}',
      description: 'Loads a specified shipment.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataShipmentInterfaceSchema),
  getV1ShipmentIdComments: oc
    .route({
      method: 'GET',
      path: '/V1/shipment/{id}/comments',
      tags: ['shipment/{id}/comments'],
      summary: 'shipment/{id}/comments',
      description: 'Lists comments for a specified shipment.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataShipmentCommentSearchResultInterfaceSchema),
  postV1ShipmentIdComments: oc
    .route({
      method: 'POST',
      path: '/V1/shipment/{id}/comments',
      tags: ['shipment/{id}/comments'],
      summary: 'shipment/{id}/comments',
      description: 'Performs persist operations for a specified shipment comment.',
      successDescription: '200 Success.',
    })
    .input(type({ id: type('string'), entity: SalesDataShipmentCommentInterfaceSchema }))
    .output(SalesDataShipmentCommentInterfaceSchema),
  postV1ShipmentIdEmails: oc
    .route({
      method: 'POST',
      path: '/V1/shipment/{id}/emails',
      tags: ['shipment/{id}/emails'],
      summary: 'shipment/{id}/emails',
      description: 'Emails user a specified shipment.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1ShipmentIdLabel: oc
    .route({
      method: 'GET',
      path: '/V1/shipment/{id}/label',
      tags: ['shipment/{id}/label'],
      summary: 'shipment/{id}/label',
      description: 'Gets a specified shipment label.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('string').describe('Shipment label.')),
  getV1Shipments: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataShipmentSearchResultInterfaceSchema),
  getV1StockItemsLowStock: oc
    .route({
      method: 'GET',
      path: '/V1/stockItems/lowStock/',
      tags: ['stockItems/lowStock/'],
      summary: 'stockItems/lowStock/',
      description: "Retrieves a list of SKU's with low inventory qty",
      successDescription: '200 Success.',
    })
    .input(
      type({
        scopeId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        qty: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'currentPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogInventoryDataStockItemCollectionInterfaceSchema),
  getV1StockItemsProductSku: oc
    .route({
      method: 'GET',
      path: '/V1/stockItems/{productSku}',
      tags: ['stockItems/{productSku}'],
      summary: 'stockItems/{productSku}',
      successDescription: '200 Success.',
    })
    .input(
      type({
        productSku: type('string'),
        'scopeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogInventoryDataStockItemInterfaceSchema),
  getV1StockStatusesProductSku: oc
    .route({
      method: 'GET',
      path: '/V1/stockStatuses/{productSku}',
      tags: ['stockStatuses/{productSku}'],
      summary: 'stockStatuses/{productSku}',
      successDescription: '200 Success.',
    })
    .input(
      type({
        productSku: type('string'),
        'scopeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CatalogInventoryDataStockStatusInterfaceSchema),
  getV1StoreStoreConfigs: oc
    .route({
      method: 'GET',
      path: '/V1/store/storeConfigs',
      tags: ['store/storeConfigs'],
      summary: 'store/storeConfigs',
      successDescription: '200 Success.',
    })
    .input(
      type({
        'storeCodes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(StoreDataStoreConfigInterfaceSchema).array()),
  getV1StoreStoreGroups: oc
    .route({
      method: 'GET',
      path: '/V1/store/storeGroups',
      tags: ['store/storeGroups'],
      summary: 'store/storeGroups',
      description: 'Retrieve list of all groups',
      successDescription: '200 Success.',
    })
    .output(type(StoreDataGroupInterfaceSchema).array()),
  getV1StoreStoreViews: oc
    .route({
      method: 'GET',
      path: '/V1/store/storeViews',
      tags: ['store/storeViews'],
      summary: 'store/storeViews',
      description: 'Retrieve list of all stores',
      successDescription: '200 Success.',
    })
    .output(type(StoreDataStoreInterfaceSchema).array()),
  getV1StoreWebsites: oc
    .route({
      method: 'GET',
      path: '/V1/store/websites',
      tags: ['store/websites'],
      summary: 'store/websites',
      description: 'Retrieve list of all websites',
      successDescription: '200 Success.',
    })
    .output(type(StoreDataWebsiteInterfaceSchema).array()),
  postV1TaxClasses: oc
    .route({
      method: 'POST',
      path: '/V1/taxClasses',
      tags: ['taxClasses'],
      summary: 'taxClasses',
      description: 'Create a Tax Class',
      successDescription: '200 Success.',
    })
    .input(type({ taxClass: TaxDataTaxClassInterfaceSchema }))
    .output(type('string').describe('id for the newly created Tax class')),
  getV1TaxClassesSearch: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TaxDataTaxClassSearchResultsInterfaceSchema),
  putV1TaxClassesClassId: oc
    .route({
      method: 'PUT',
      path: '/V1/taxClasses/{classId}',
      tags: ['taxClasses/{classId}'],
      summary: 'taxClasses/{classId}',
      description: 'Create a Tax Class',
      successDescription: '200 Success.',
    })
    .input(type({ classId: type('string'), taxClass: TaxDataTaxClassInterfaceSchema }))
    .output(type('string').describe('id for the newly created Tax class')),
  getV1TaxClassesTaxClassId: oc
    .route({
      method: 'GET',
      path: '/V1/taxClasses/{taxClassId}',
      tags: ['taxClasses/{taxClassId}'],
      summary: 'taxClasses/{taxClassId}',
      description: 'Get a tax class with the given tax class id.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        taxClassId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TaxDataTaxClassInterfaceSchema),
  deleteV1TaxClassesTaxClassId: oc
    .route({
      method: 'DELETE',
      path: '/V1/taxClasses/{taxClassId}',
      tags: ['taxClasses/{taxClassId}'],
      summary: 'taxClasses/{taxClassId}',
      description: 'Delete a tax class with the given tax class id.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        taxClassId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean').describe('True if the tax class was deleted, false otherwise')),
  postV1TaxRates: oc
    .route({
      method: 'POST',
      path: '/V1/taxRates',
      tags: ['taxRates'],
      summary: 'taxRates',
      description: 'Create or update tax rate',
      successDescription: '200 Success.',
    })
    .input(type({ taxRate: TaxDataTaxRateInterfaceSchema }))
    .output(TaxDataTaxRateInterfaceSchema),
  putV1TaxRates: oc
    .route({
      method: 'PUT',
      path: '/V1/taxRates',
      tags: ['taxRates'],
      summary: 'taxRates',
      description: 'Create or update tax rate',
      successDescription: '200 Success.',
    })
    .input(type({ taxRate: TaxDataTaxRateInterfaceSchema }))
    .output(TaxDataTaxRateInterfaceSchema),
  getV1TaxRatesSearch: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TaxDataTaxRateSearchResultsInterfaceSchema),
  getV1TaxRatesRateId: oc
    .route({
      method: 'GET',
      path: '/V1/taxRates/{rateId}',
      tags: ['taxRates/{rateId}'],
      summary: 'taxRates/{rateId}',
      description: 'Get tax rate',
      successDescription: '200 Success.',
    })
    .input(
      type({
        rateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TaxDataTaxRateInterfaceSchema),
  deleteV1TaxRatesRateId: oc
    .route({
      method: 'DELETE',
      path: '/V1/taxRates/{rateId}',
      tags: ['taxRates/{rateId}'],
      summary: 'taxRates/{rateId}',
      description: 'Delete tax rate',
      successDescription: '200 Success.',
    })
    .input(
      type({
        rateId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  postV1TaxRules: oc
    .route({
      method: 'POST',
      path: '/V1/taxRules',
      tags: ['taxRules'],
      summary: 'taxRules',
      description: 'Save TaxRule',
      successDescription: '200 Success.',
    })
    .input(type({ rule: TaxDataTaxRuleInterfaceSchema }))
    .output(TaxDataTaxRuleInterfaceSchema),
  putV1TaxRules: oc
    .route({
      method: 'PUT',
      path: '/V1/taxRules',
      tags: ['taxRules'],
      summary: 'taxRules',
      description: 'Save TaxRule',
      successDescription: '200 Success.',
    })
    .input(type({ rule: TaxDataTaxRuleInterfaceSchema }))
    .output(TaxDataTaxRuleInterfaceSchema),
  getV1TaxRulesSearch: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TaxDataTaxRuleSearchResultsInterfaceSchema),
  getV1TaxRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/V1/taxRules/{ruleId}',
      tags: ['taxRules/{ruleId}'],
      summary: 'taxRules/{ruleId}',
      description: 'Get TaxRule',
      successDescription: '200 Success.',
    })
    .input(
      type({
        ruleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TaxDataTaxRuleInterfaceSchema),
  deleteV1TaxRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/V1/taxRules/{ruleId}',
      tags: ['taxRules/{ruleId}'],
      summary: 'taxRules/{ruleId}',
      description: 'Delete TaxRule',
      successDescription: '200 Success.',
    })
    .input(
      type({
        ruleId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type('boolean')),
  getV1Team: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CompanyDataTeamSearchResultsInterfaceSchema),
  postV1TeamCompanyId: oc
    .route({
      method: 'POST',
      path: '/V1/team/{companyId}',
      tags: ['team/{companyId}'],
      summary: 'team/{companyId}',
      description: 'Create a team in the company structure.',
      successStatus: 201,
    })
    .input(
      type({
        companyId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        team: CompanyDataTeamInterfaceSchema,
      }),
    ),
  getV1TeamTeamId: oc
    .route({
      method: 'GET',
      path: '/V1/team/{teamId}',
      tags: ['team/{teamId}'],
      summary: 'team/{teamId}',
      description: 'Returns data for a team in the company, by entity id.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        teamId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CompanyDataTeamInterfaceSchema),
  putV1TeamTeamId: oc
    .route({
      method: 'PUT',
      path: '/V1/team/{teamId}',
      tags: ['team/{teamId}'],
      summary: 'team/{teamId}',
      description: 'Update a team in the company structure.',
      successDescription: '200 Success.',
    })
    .input(type({ teamId: type('string'), team: CompanyDataTeamInterfaceSchema }))
    .output(type('boolean')),
  deleteV1TeamTeamId: oc
    .route({
      method: 'DELETE',
      path: '/V1/team/{teamId}',
      tags: ['team/{teamId}'],
      summary: 'team/{teamId}',
      description: 'Delete a team from the company structure.',
      successStatus: 204,
    })
    .input(
      type({
        teamId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  putV1TemandoRmaRmaIdShipments: oc
    .route({
      method: 'PUT',
      path: '/V1/temando/rma/{rmaId}/shipments',
      tags: ['temando/rma/{rmaId}/shipments'],
      summary: 'temando/rma/{rmaId}/shipments',
      description: 'Assign platform shipment IDs to a core RMA entity.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        rmaId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        returnShipmentIds: type('string[]'),
      }),
    )
    .output(type('number.integer').describe('Number of successfully assigned shipment IDs.')),
  getV1Transactions: oc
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
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][value]?': type('string'),
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': type('string'),
        'searchCriteria[sortOrders][0][field]?': type('string'),
        'searchCriteria[sortOrders][0][direction]?': type('string'),
        'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataTransactionSearchResultInterfaceSchema),
  getV1TransactionsId: oc
    .route({
      method: 'GET',
      path: '/V1/transactions/{id}',
      tags: ['transactions/{id}'],
      summary: 'transactions/{id}',
      description: 'Loads a specified transaction.',
      successDescription: '200 Success.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SalesDataTransactionInterfaceSchema),
  postV1WorldpayGuestCartsCartIdPaymentInformation: oc
    .route({
      method: 'POST',
      path: '/V1/worldpay-guest-carts/{cartId}/payment-information',
      tags: ['worldpay-guest-carts/{cartId}/payment-information'],
      summary: 'worldpay-guest-carts/{cartId}/payment-information',
      description: 'Proxy handler for guest place order',
      successDescription: '200 Success.',
    })
    .input(
      type({
        cartId: type('string'),
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        email: type('string'),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.')),
}
