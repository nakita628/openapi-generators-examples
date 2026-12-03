import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const V1Router = t.router({
  deleteV1AddressesAddressId: t.procedure
    .input(v.object({ addressId: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AmazonBillingAddressAmazonOrderReferenceId: t.procedure
    .input(v.object({ amazonOrderReferenceId: v.string(), addressConsentToken: v.string() }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AmazonShippingAddressAmazonOrderReferenceId: t.procedure
    .input(v.object({ amazonOrderReferenceId: v.string(), addressConsentToken: v.string() }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AmazonOrderRef: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AnalyticsLink: t.procedure.output(AnalyticsDataLinkInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AttributeMetadataCustomer: t.procedure
    .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAttributeAttributeCode: t.procedure
    .input(v.object({ attributeCode: v.string() }))
    .output(CustomerDataAttributeMetadataInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerCustom: t.procedure
    .input(v.partial(v.object({ dataInterfaceName: v.string() })))
    .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerFormFormCode: t.procedure
    .input(v.object({ formCode: v.string() }))
    .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddress: t.procedure
    .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressAttributeAttributeCode: t.procedure
    .input(v.object({ attributeCode: v.string() }))
    .output(CustomerDataAttributeMetadataInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressCustom: t.procedure
    .input(v.partial(v.object({ dataInterfaceName: v.string() })))
    .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressFormFormCode: t.procedure
    .input(v.object({ formCode: v.string() }))
    .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidDetailedStatus: t.procedure
    .input(v.object({ bulkUuid: v.string() }))
    .output(AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidOperationStatusStatus: t.procedure
    .input(v.object({ bulkUuid: v.string(), status: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidStatus: t.procedure
    .input(v.object({ bulkUuid: v.string() }))
    .output(AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleProductsOptionsAdd: t.procedure
    .input(v.object({ option: BundleDataOptionInterfaceSchema }))
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsOptionsTypes: t.procedure
    .output(v.array(BundleDataOptionTypeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BundleProductsOptionsOptionId: t.procedure
    .input(v.object({ optionId: v.string(), option: BundleDataOptionInterfaceSchema }))
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsProductSkuChildren: t.procedure
    .input(
      v.object({ productSku: v.string(), optionId: v.optional(v.pipe(v.number(), v.integer())) }),
    )
    .output(v.array(BundleDataLinkInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BundleProductsSkuLinksId: t.procedure
    .input(
      v.object({ sku: v.string(), id: v.string(), linkedProduct: BundleDataLinkInterfaceSchema }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleProductsSkuLinksOptionId: t.procedure
    .input(
      v.object({
        sku: v.string(),
        optionId: v.pipe(v.number(), v.integer()),
        linkedProduct: BundleDataLinkInterfaceSchema,
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsSkuOptionsAll: t.procedure
    .input(v.object({ sku: v.string() }))
    .output(v.array(BundleDataOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsSkuOptionsOptionId: t.procedure
    .input(v.object({ sku: v.string(), optionId: v.pipe(v.number(), v.integer()) }))
    .output(BundleDataOptionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleProductsSkuOptionsOptionId: t.procedure
    .input(v.object({ sku: v.string(), optionId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSku: t.procedure
    .input(
      v.object({
        sku: v.string(),
        optionId: v.pipe(v.number(), v.integer()),
        childSku: v.string(),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Carts: t.procedure
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Cart ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCode: t.procedure
    .input(v.object({ cartId: v.string(), giftCardCode: v.string() }))
    .output(v.number())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsGuestCartsCartIdGiftCards: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(v.object({ cartId: v.string(), giftCardCode: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsLicence: t.procedure
    .output(v.array(CheckoutAgreementsDataAgreementInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMine: t.procedure.output(QuoteDataCartInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1CartsMine: t.procedure
    .input(v.object({ quote: QuoteDataCartInterfaceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMine: t.procedure
    .output(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineBalanceApply: t.procedure.output(v.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineBalanceUnapply: t.procedure.output(v.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CartsMineBillingAddress: t.procedure.output(QuoteDataAddressInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineBillingAddress: t.procedure
    .input(
      v.object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: v.optional(v.boolean()),
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineCheckGiftCardGiftCardCode: t.procedure
    .input(v.object({ giftCardCode: v.string() }))
    .output(v.number())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineCheckoutFields: t.procedure
    .input(v.object({ serviceSelection: v.array(FrameworkAttributeInterfaceSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineCollectTotals: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineCollectionPointSearchRequest: t.procedure
    .input(v.object({ countryId: v.string(), postcode: v.string() }))
    .output(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineCollectionPointSearchRequest: t.procedure.output(v.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CartsMineCollectionPointSearchResult: t.procedure
    .output(v.array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineCollectionPointSelect: t.procedure
    .input(v.object({ entityId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineCoupons: t.procedure
    .output(v.pipe(v.string(), v.description('The coupon code data.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineCoupons: t.procedure.output(v.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1CartsMineCouponsCouponCode: t.procedure
    .input(v.object({ couponCode: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineDeliveryOption: t.procedure
    .input(v.object({ selectedOption: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineEstimateShippingMethods: t.procedure
    .input(v.object({ address: QuoteDataAddressInterfaceSchema }))
    .output(
      v.pipe(
        v.array(QuoteDataShippingMethodInterfaceSchema),
        v.description('An array of shipping methods'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineEstimateShippingMethodsByAddressId: t.procedure
    .input(
      v.object({
        addressId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The estimate address id'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(QuoteDataShippingMethodInterfaceSchema),
        v.description('An array of shipping methods.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineGiftMessage: t.procedure.output(GiftMessageDataMessageInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineGiftMessage: t.procedure
    .input(v.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineGiftMessageItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineGiftMessageItemId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(v.number(), v.integer()),
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineGiftCards: t.procedure
    .input(v.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineGiftCardsGiftCardCode: t.procedure
    .input(v.object({ giftCardCode: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineItems: t.procedure
    .output(v.pipe(v.array(QuoteDataCartItemInterfaceSchema), v.description('Array of items.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineItems: t.procedure
    .input(v.object({ cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineItemsItemId: t.procedure
    .input(v.object({ itemId: v.string(), cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineItemsItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineOrder: t.procedure
    .input(v.partial(v.object({ paymentMethod: QuoteDataPaymentInterfaceSchema })))
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMinePaymentInformation: t.procedure
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMinePaymentInformation: t.procedure
    .input(
      v.object({
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMinePaymentMethods: t.procedure
    .output(
      v.pipe(
        v.array(QuoteDataPaymentMethodInterfaceSchema),
        v.description('Array of payment methods.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineSelectedPaymentMethod: t.procedure
    .output(QuoteDataPaymentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineSelectedPaymentMethod: t.procedure
    .input(v.object({ method: QuoteDataPaymentInterfaceSchema }))
    .output(v.pipe(v.string(), v.description('redirect url or error message.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineSetPaymentInformation: t.procedure
    .input(
      v.object({
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineShippingInformation: t.procedure
    .input(v.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineShippingMethods: t.procedure
    .output(
      v.pipe(
        v.array(QuoteDataShippingMethodInterfaceSchema),
        v.description('An array of shipping methods.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineTotals: t.procedure.output(QuoteDataTotalsInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineTotalsInformation: t.procedure
    .input(v.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }))
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(QuoteDataCartSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartId: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(QuoteDataCartInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartId: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
        storeId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdBillingAddress: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(QuoteDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdBillingAddress: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: v.optional(v.boolean()),
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdCoupons: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.string(), v.description('The coupon code data.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdCoupons: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdCouponsCouponCode: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()), couponCode: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdEstimateShippingMethods: t.procedure
    .input(v.object({ cartId: v.string(), address: QuoteDataAddressInterfaceSchema }))
    .output(
      v.pipe(
        v.array(QuoteDataShippingMethodInterfaceSchema),
        v.description('An array of shipping methods'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdEstimateShippingMethodsByAddressId: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        addressId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The estimate address id'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(QuoteDataShippingMethodInterfaceSchema),
        v.description('An array of shipping methods.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdGiftMessage: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdGiftMessage: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdGiftMessageItemId: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdGiftMessageItemId: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdGiftCards: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()), giftCardCode: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdItems: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.array(QuoteDataCartItemInterfaceSchema), v.description('Array of items.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdItemsItemId: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        itemId: v.string(),
        cartItem: QuoteDataCartItemInterfaceSchema,
      }),
    )
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdItemsItemId: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        itemId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdOrder: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        paymentMethod: v.optional(QuoteDataPaymentInterfaceSchema),
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdPaymentMethods: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(
      v.pipe(
        v.array(QuoteDataPaymentMethodInterfaceSchema),
        v.description('Array of payment methods.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdSelectedPaymentMethod: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(QuoteDataPaymentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdSelectedPaymentMethod: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        method: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(v.pipe(v.string(), v.description('redirect url or error message.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdShippingInformation: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdShippingMethods: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(
      v.pipe(
        v.array(QuoteDataShippingMethodInterfaceSchema),
        v.description('An array of shipping methods.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdTotals: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(QuoteDataTotalsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdTotalsInformation: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsQuoteIdGiftCards: t.procedure
    .input(v.object({ quoteId: v.pipe(v.number(), v.integer()) }))
    .output(GiftCardAccountDataGiftCardAccountInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsQuoteIdItems: t.procedure
    .input(v.object({ quoteId: v.string(), cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Categories: t.procedure
    .input(
      v.partial(
        v.object({
          rootCategoryId: v.pipe(v.number(), v.integer()),
          depth: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CatalogDataCategoryTreeInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Categories: t.procedure
    .input(v.object({ category: CatalogDataCategoryInterfaceSchema }))
    .output(CatalogDataCategoryInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributes: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CatalogDataCategoryAttributeSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributesAttributeCode: t.procedure
    .input(v.object({ attributeCode: v.string() }))
    .output(CatalogDataCategoryAttributeInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributesAttributeCodeOptions: t.procedure
    .input(v.object({ attributeCode: v.string() }))
    .output(v.array(EavDataAttributeOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesList: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CatalogDataCategorySearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesCategoryId: t.procedure
    .input(
      v.object({
        categoryId: v.pipe(v.number(), v.integer()),
        storeId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CatalogDataCategoryInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CategoriesCategoryId: t.procedure
    .input(v.object({ categoryId: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.boolean(), v.description('Will returned True if deleted')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesCategoryIdMove: t.procedure
    .input(
      v.object({
        categoryId: v.pipe(v.number(), v.integer()),
        afterId: v.optional(v.pipe(v.number(), v.integer())),
        parentId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesCategoryIdProducts: t.procedure
    .input(v.object({ categoryId: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CatalogDataCategoryProductLinkInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesCategoryIdProducts: t.procedure
    .input(
      v.object({
        categoryId: v.string(),
        productLink: CatalogDataCategoryProductLinkInterfaceSchema,
      }),
    )
    .output(v.pipe(v.boolean(), v.description('will returned True if assigned')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CategoriesCategoryIdProducts: t.procedure
    .input(
      v.object({
        categoryId: v.string(),
        productLink: CatalogDataCategoryProductLinkInterfaceSchema,
      }),
    )
    .output(v.pipe(v.boolean(), v.description('will returned True if assigned')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CategoriesCategoryIdProductsSku: t.procedure
    .input(v.object({ categoryId: v.string(), sku: v.string() }))
    .output(
      v.pipe(v.boolean(), v.description('will returned True if products successfully deleted')),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesId: t.procedure
    .input(v.object({ id: v.string(), category: CatalogDataCategoryInterfaceSchema }))
    .output(CatalogDataCategoryInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CmsBlock: t.procedure
    .input(v.object({ block: CmsDataBlockInterfaceSchema }))
    .output(CmsDataBlockInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsBlockSearch: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CmsDataBlockSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsBlockBlockId: t.procedure
    .input(v.object({ blockId: v.pipe(v.number(), v.integer()) }))
    .output(CmsDataBlockInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CmsBlockBlockId: t.procedure
    .input(v.object({ blockId: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CmsBlockId: t.procedure
    .input(v.object({ id: v.string(), block: CmsDataBlockInterfaceSchema }))
    .output(CmsDataBlockInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CmsPage: t.procedure
    .input(v.object({ page: CmsDataPageInterfaceSchema }))
    .output(CmsDataPageInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsPageSearch: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CmsDataPageSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CmsPageId: t.procedure
    .input(v.object({ id: v.string(), page: CmsDataPageInterfaceSchema }))
    .output(CmsDataPageInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsPagePageId: t.procedure
    .input(v.object({ pageId: v.pipe(v.number(), v.integer()) }))
    .output(CmsDataPageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CmsPagePageId: t.procedure
    .input(v.object({ pageId: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Company: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CompanyDataCompanySearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Company: t.procedure
    .input(v.object({ company: CompanyDataCompanyInterfaceSchema }))
    .output(CompanyDataCompanyInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyAssignRoles: t.procedure
    .input(
      v.object({
        roles: v.array(CompanyDataRoleInterfaceSchema),
        userId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRole: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CompanyDataRoleSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyRole: t.procedure
    .input(v.object({ role: CompanyDataRoleInterfaceSchema }))
    .output(CompanyDataRoleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyRoleId: t.procedure
    .input(v.object({ id: v.string(), role: CompanyDataRoleInterfaceSchema }))
    .output(CompanyDataRoleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRoleRoleId: t.procedure
    .input(v.object({ roleId: v.pipe(v.number(), v.integer()) }))
    .output(CompanyDataRoleInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CompanyRoleRoleId: t.procedure
    .input(v.object({ roleId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRoleRoleIdUsers: t.procedure
    .input(v.object({ roleId: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CustomerDataCustomerInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCompanyId: t.procedure
    .input(v.object({ companyId: v.pipe(v.number(), v.integer()) }))
    .output(CompanyDataCompanyInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCompanyId: t.procedure
    .input(v.object({ companyId: v.string(), company: CompanyDataCompanyInterfaceSchema }))
    .output(CompanyDataCompanyInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CompanyCompanyId: t.procedure
    .input(v.object({ companyId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCredits: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CompanyCreditDataCreditLimitSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsCompanyCompanyId: t.procedure
    .input(v.object({ companyId: v.pipe(v.number(), v.integer()) }))
    .output(CompanyCreditDataCreditLimitInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsHistory: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CompanyCreditDataHistorySearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCreditsHistoryHistoryId: t.procedure
    .input(
      v.object({
        historyId: v.pipe(v.number(), v.integer()),
        comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
        purchaseOrder: v.optional(v.pipe(v.string(), v.description('[optional]'))),
      }),
    )
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsCreditId: t.procedure
    .input(v.object({ creditId: v.pipe(v.number(), v.integer()), reload: v.optional(v.boolean()) }))
    .output(CompanyCreditDataCreditLimitInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyCreditsCreditIdDecreaseBalance: t.procedure
    .input(
      v.object({
        creditId: v.pipe(v.number(), v.integer()),
        comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
        currency: v.string(),
        operationType: v.pipe(v.number(), v.integer()),
        options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
        value: v.number(),
      }),
    )
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyCreditsCreditIdIncreaseBalance: t.procedure
    .input(
      v.object({
        creditId: v.pipe(v.number(), v.integer()),
        comment: v.optional(v.pipe(v.string(), v.description('[optional]'))),
        currency: v.string(),
        operationType: v.pipe(v.number(), v.integer()),
        options: v.optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
        value: v.number(),
      }),
    )
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCreditsId: t.procedure
    .input(v.object({ id: v.string(), creditLimit: CompanyCreditDataCreditLimitInterfaceSchema }))
    .output(CompanyCreditDataCreditLimitInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurableProductsVariation: t.procedure
    .input(
      v.object({
        options: v.array(ConfigurableProductDataOptionInterfaceSchema),
        product: CatalogDataProductInterfaceSchema,
      }),
    )
    .output(v.array(CatalogDataProductInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigurableProductsSkuChild: t.procedure
    .input(v.object({ sku: v.string(), childSku: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuChildren: t.procedure
    .input(v.object({ sku: v.string() }))
    .output(v.array(CatalogDataProductInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurableProductsSkuChildrenChildSku: t.procedure
    .input(v.object({ sku: v.string(), childSku: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigurableProductsSkuOptions: t.procedure
    .input(v.object({ sku: v.string(), option: ConfigurableProductDataOptionInterfaceSchema }))
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuOptionsAll: t.procedure
    .input(v.object({ sku: v.string() }))
    .output(v.array(ConfigurableProductDataOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(v.object({ sku: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .output(ConfigurableProductDataOptionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(
      v.object({
        sku: v.string(),
        id: v.string(),
        option: ConfigurableProductDataOptionInterfaceSchema,
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(v.object({ sku: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Coupons: t.procedure
    .input(v.object({ coupon: SalesRuleDataCouponInterfaceSchema }))
    .output(SalesRuleDataCouponInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsDeleteByCodes: t.procedure
    .input(v.object({ codes: v.array(v.string()), ignoreInvalidCoupons: v.optional(v.boolean()) }))
    .output(SalesRuleDataCouponMassDeleteResultInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsDeleteByIds: t.procedure
    .input(
      v.object({
        ids: v.array(v.pipe(v.number(), v.integer())),
        ignoreInvalidCoupons: v.optional(v.boolean()),
      }),
    )
    .output(SalesRuleDataCouponMassDeleteResultInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsGenerate: t.procedure
    .input(v.object({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema }))
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CouponsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SalesRuleDataCouponSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CouponsCouponId: t.procedure
    .input(v.object({ couponId: v.pipe(v.number(), v.integer()) }))
    .output(SalesRuleDataCouponInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CouponsCouponId: t.procedure
    .input(v.object({ couponId: v.string(), coupon: SalesRuleDataCouponInterfaceSchema }))
    .output(SalesRuleDataCouponInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CouponsCouponId: t.procedure
    .input(v.object({ couponId: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Creditmemo: t.procedure
    .input(v.object({ entity: SalesDataCreditmemoInterfaceSchema }))
    .output(SalesDataCreditmemoInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoRefund: t.procedure
    .input(
      v.object({
        creditmemo: SalesDataCreditmemoInterfaceSchema,
        offlineRequested: v.optional(v.boolean()),
      }),
    )
    .output(SalesDataCreditmemoInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemoId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SalesDataCreditmemoInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemoId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemoIdComments: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SalesDataCreditmemoCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoIdComments: t.procedure
    .input(v.object({ id: v.string(), entity: SalesDataCreditmemoCommentInterfaceSchema }))
    .output(SalesDataCreditmemoCommentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoIdEmails: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Creditmemos: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SalesDataCreditmemoSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerGroups: t.procedure
    .input(v.object({ group: CustomerDataGroupInterfaceSchema }))
    .output(CustomerDataGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsDefault: t.procedure
    .input(v.partial(v.object({ storeId: v.pipe(v.number(), v.integer()) })))
    .output(CustomerDataGroupInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomerGroupsDefaultId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsDefaultStoreId: t.procedure
    .input(v.object({ storeId: v.pipe(v.number(), v.integer()) }))
    .output(CustomerDataGroupInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CustomerDataGroupSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CustomerDataGroupInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomerGroupsId: t.procedure
    .input(v.object({ id: v.string(), group: CustomerDataGroupInterfaceSchema }))
    .output(CustomerDataGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomerGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsIdPermissions: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Customers: t.procedure
    .input(
      v.object({
        customer: CustomerDataCustomerInterfaceSchema,
        password: v.optional(v.string()),
        redirectUrl: v.optional(v.string()),
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersAddressesAddressId: t.procedure
    .input(v.object({ addressId: v.pipe(v.number(), v.integer()) }))
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersConfirm: t.procedure
    .input(
      v.object({
        email: v.string(),
        redirectUrl: v.optional(v.string()),
        websiteId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersIsEmailAvailable: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersMe: t.procedure.output(CustomerDataCustomerInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1CustomersMe: t.procedure
    .input(
      v.object({
        customer: CustomerDataCustomerInterfaceSchema,
        passwordHash: v.optional(v.string()),
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersMeActivate: t.procedure
    .input(v.object({ confirmationKey: v.string() }))
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersMeBillingAddress: t.procedure
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersMePassword: t.procedure
    .input(v.object({ currentPassword: v.string(), newPassword: v.string() }))
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersMeShippingAddress: t.procedure
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersPassword: t.procedure
    .input(
      v.object({
        email: v.string(),
        template: v.string(),
        websiteId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersResetPassword: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersSearch: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CustomerDataCustomerSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersValidate: t.procedure
    .input(v.object({ customer: CustomerDataCustomerInterfaceSchema }))
    .output(CustomerDataValidationResultsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerId: t.procedure
    .input(v.object({ customerId: v.pipe(v.number(), v.integer()) }))
    .output(CustomerDataCustomerInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersCustomerId: t.procedure
    .input(
      v.object({
        customerId: v.string(),
        customer: CustomerDataCustomerInterfaceSchema,
        passwordHash: v.optional(v.string()),
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerId: t.procedure
    .input(v.object({ customerId: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdBillingAddress: t.procedure
    .input(v.object({ customerId: v.pipe(v.number(), v.integer()) }))
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerIdCarts: t.procedure
    .input(v.object({ customerId: v.pipe(v.number(), v.integer()) }))
    .output(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdConfirm: t.procedure
    .input(v.object({ customerId: v.pipe(v.number(), v.integer()) }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkToken: t.procedure
    .input(
      v.object({ customerId: v.pipe(v.number(), v.integer()), resetPasswordLinkToken: v.string() }),
    )
    .output(v.pipe(v.boolean(), v.description('True if the token is valid')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdPermissionsReadonly: t.procedure
    .input(v.object({ customerId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdShippingAddress: t.procedure
    .input(v.object({ customerId: v.pipe(v.number(), v.integer()) }))
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersEmailActivate: t.procedure
    .input(v.object({ email: v.string(), confirmationKey: v.string() }))
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCountries: t.procedure
    .output(v.array(DirectoryDataCountryInformationInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCountriesCountryId: t.procedure
    .input(v.object({ countryId: v.string() }))
    .output(DirectoryDataCountryInformationInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCurrency: t.procedure
    .output(DirectoryDataCurrencyInformationInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EavAttributeSets: t.procedure
    .input(
      v.object({
        attributeSet: EavDataAttributeSetInterfaceSchema,
        entityTypeCode: v.string(),
        skeletonId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EavAttributeSetsList: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(EavDataAttributeSetSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EavAttributeSetsAttributeSetId: t.procedure
    .input(v.object({ attributeSetId: v.pipe(v.number(), v.integer()) }))
    .output(EavDataAttributeSetInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EavAttributeSetsAttributeSetId: t.procedure
    .input(
      v.object({ attributeSetId: v.string(), attributeSet: EavDataAttributeSetInterfaceSchema }),
    )
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EavAttributeSetsAttributeSetId: t.procedure
    .input(v.object({ attributeSetId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GiftWrappings: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(GiftWrappingDataWrappingSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GiftWrappings: t.procedure
    .input(
      v.object({
        data: GiftWrappingDataWrappingInterfaceSchema,
        storeId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GiftWrappingDataWrappingInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GiftWrappingsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        storeId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GiftWrappingDataWrappingInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GiftWrappingsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GiftWrappingsWrappingId: t.procedure
    .input(
      v.object({
        wrappingId: v.string(),
        data: GiftWrappingDataWrappingInterfaceSchema,
        storeId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GiftWrappingDataWrappingInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GiftregistryMineEstimateShippingMethods: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCarts: t.procedure
    .output(v.pipe(v.string(), v.description('Cart ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartId: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(QuoteDataCartInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartId: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        customerId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The customer ID.')),
        storeId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdBillingAddress: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(QuoteDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdBillingAddress: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: v.optional(v.boolean()),
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdCheckoutFields: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        serviceSelection: v.array(FrameworkAttributeInterfaceSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCollectTotals: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCollectionPointSearchRequest: t.procedure
    .input(v.object({ cartId: v.string(), countryId: v.string(), postcode: v.string() }))
    .output(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdCollectionPointSearchRequest: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdCollectionPointSearchResult: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(v.array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdCollectionPointSelect: t.procedure
    .input(v.object({ cartId: v.string(), entityId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdCoupons: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(v.pipe(v.string(), v.description('The coupon code data.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdCoupons: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCouponsCouponCode: t.procedure
    .input(v.object({ cartId: v.string(), couponCode: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdDeliveryOption: t.procedure
    .input(v.object({ cartId: v.string(), selectedOption: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdEstimateShippingMethods: t.procedure
    .input(v.object({ cartId: v.string(), address: QuoteDataAddressInterfaceSchema }))
    .output(
      v.pipe(
        v.array(QuoteDataShippingMethodInterfaceSchema),
        v.description('An array of shipping methods'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdGiftMessage: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdGiftMessage: t.procedure
    .input(v.object({ cartId: v.string(), giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdGiftMessageItemId: t.procedure
    .input(v.object({ cartId: v.string(), itemId: v.pipe(v.number(), v.integer()) }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdGiftMessageItemId: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        itemId: v.pipe(v.number(), v.integer()),
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdItems: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(v.pipe(v.array(QuoteDataCartItemInterfaceSchema), v.description('Array of items.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdItems: t.procedure
    .input(v.object({ cartId: v.string(), cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdItemsItemId: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        itemId: v.string(),
        cartItem: QuoteDataCartItemInterfaceSchema,
      }),
    )
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdItemsItemId: t.procedure
    .input(v.object({ cartId: v.string(), itemId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdOrder: t.procedure
    .input(
      v.object({ cartId: v.string(), paymentMethod: v.optional(QuoteDataPaymentInterfaceSchema) }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdPaymentInformation: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdPaymentInformation: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        email: v.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdPaymentMethods: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(
      v.pipe(
        v.array(QuoteDataPaymentMethodInterfaceSchema),
        v.description('Array of payment methods.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdSelectedPaymentMethod: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(QuoteDataPaymentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdSelectedPaymentMethod: t.procedure
    .input(v.object({ cartId: v.string(), method: QuoteDataPaymentInterfaceSchema }))
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Payment method ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdSetPaymentInformation: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        email: v.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdShippingInformation: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdShippingMethods: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(
      v.pipe(
        v.array(QuoteDataShippingMethodInterfaceSchema),
        v.description('An array of shipping methods.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdTotals: t.procedure
    .input(v.object({ cartId: v.string() }))
    .output(QuoteDataTotalsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdTotalsInformation: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestGiftregistryCartIdEstimateShippingMethods: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1HierarchyMoveId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        newParentId: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HierarchyId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CompanyDataHierarchyInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationAdminToken: t.procedure
    .input(v.object({ password: v.string(), username: v.string() }))
    .output(v.pipe(v.string(), v.description('Token created')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationCustomerToken: t.procedure
    .input(v.object({ password: v.string(), username: v.string() }))
    .output(v.pipe(v.string(), v.description('Token created')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoiceInvoiceIdRefund: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(v.number(), v.integer()),
        appendComment: v.optional(v.boolean()),
        arguments: v.optional(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
        comment: v.optional(SalesDataCreditmemoCommentCreationInterfaceSchema),
        isOnline: v.optional(v.boolean()),
        items: v.optional(v.array(SalesDataCreditmemoItemCreationInterfaceSchema)),
        notify: v.optional(v.boolean()),
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invoices: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SalesDataInvoiceSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invoices: t.procedure
    .input(v.object({ entity: SalesDataInvoiceInterfaceSchema }))
    .output(SalesDataInvoiceInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesComments: t.procedure
    .input(v.object({ entity: SalesDataInvoiceCommentInterfaceSchema }))
    .output(SalesDataInvoiceCommentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SalesDataInvoiceInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdCapture: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesIdComments: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SalesDataInvoiceCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdEmails: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdVoid: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Modules: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1NegotiableCartsCartIdBillingAddress: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(QuoteDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdBillingAddress: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: v.optional(v.boolean()),
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Address ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NegotiableCartsCartIdCoupons: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableCartsCartIdCouponsCouponCode: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()), couponCode: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdEstimateShippingMethods: t.procedure
    .input(v.object({ cartId: v.string(), address: QuoteDataAddressInterfaceSchema }))
    .output(
      v.pipe(
        v.array(QuoteDataShippingMethodInterfaceSchema),
        v.description('An array of shipping methods'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressId: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        addressId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The estimate address id'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(QuoteDataShippingMethodInterfaceSchema),
        v.description('An array of shipping methods.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdGiftCards: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NegotiableCartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()), giftCardCode: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableCartsCartIdPaymentInformation: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdPaymentInformation: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdSetPaymentInformation: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdShippingInformation: t.procedure
    .input(
      v.object({
        cartId: v.pipe(v.number(), v.integer()),
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableCartsCartIdTotals: t.procedure
    .input(v.object({ cartId: v.pipe(v.number(), v.integer()) }))
    .output(QuoteDataTotalsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableQuoteAttachmentContent: t.procedure
    .input(v.object({ attachmentIds: v.array(v.pipe(v.number(), v.integer())) }))
    .output(v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteDecline: t.procedure
    .input(v.object({ quoteId: v.pipe(v.number(), v.integer()), reason: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuotePricesUpdated: t.procedure
    .input(v.object({ quoteIds: v.array(v.pipe(v.number(), v.integer())) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteRequest: t.procedure
    .input(
      v.object({
        comment: v.optional(v.string()),
        files: v.optional(v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
        quoteId: v.pipe(v.number(), v.integer()),
        quoteName: v.string(),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteSubmitToCustomer: t.procedure
    .input(
      v.object({
        comment: v.optional(v.string()),
        files: v.optional(v.array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
        quoteId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableQuoteQuoteId: t.procedure
    .input(v.object({ quoteId: v.string(), quote: QuoteDataCartInterfaceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableQuoteQuoteIdComments: t.procedure
    .input(v.object({ quoteId: v.pipe(v.number(), v.integer()) }))
    .output(
      v.pipe(
        v.array(NegotiableQuoteDataCommentInterfaceSchema),
        v.description('An array of quote comments.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableQuoteQuoteIdShippingMethod: t.procedure
    .input(
      v.object({
        quoteId: v.pipe(v.number(), v.integer()),
        shippingMethod: v.pipe(v.string(), v.description('The shipping method code.')),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdInvoice: t.procedure
    .input(
      v.object({
        orderId: v.pipe(v.number(), v.integer()),
        appendComment: v.optional(v.boolean()),
        arguments: v.optional(SalesDataInvoiceCreationArgumentsInterfaceSchema),
        capture: v.optional(v.boolean()),
        comment: v.optional(SalesDataInvoiceCommentCreationInterfaceSchema),
        items: v.optional(v.array(SalesDataInvoiceItemCreationInterfaceSchema)),
        notify: v.optional(v.boolean()),
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdRefund: t.procedure
    .input(
      v.object({
        orderId: v.pipe(v.number(), v.integer()),
        appendComment: v.optional(v.boolean()),
        arguments: v.optional(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
        comment: v.optional(SalesDataCreditmemoCommentCreationInterfaceSchema),
        items: v.optional(v.array(SalesDataCreditmemoItemCreationInterfaceSchema)),
        notify: v.optional(v.boolean()),
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdShip: t.procedure
    .input(
      v.object({
        orderId: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Orders: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SalesDataOrderSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Orders: t.procedure
    .input(v.object({ entity: SalesDataOrderInterfaceSchema }))
    .output(SalesDataOrderInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersCreate: t.procedure
    .input(v.object({ entity: SalesDataOrderInterfaceSchema }))
    .output(SalesDataOrderInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersItems: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SalesDataOrderItemSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersItemsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SalesDataOrderItemInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SalesDataOrderInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdCancel: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersIdComments: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SalesDataOrderStatusHistorySearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdComments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        statusHistory: SalesDataOrderStatusHistoryInterfaceSchema,
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdEmails: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdHold: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersIdStatuses: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.string(), v.description('Order status.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdUnhold: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersParentId: t.procedure
    .input(v.object({ parent_id: v.string(), entity: SalesDataOrderAddressInterfaceSchema }))
    .output(SalesDataOrderAddressInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Products: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CatalogDataProductSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Products: t.procedure
    .input(
      v.object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: v.optional(v.boolean()),
      }),
    )
    .output(CatalogDataProductInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsRenderInfo: t.procedure
    .input(
      v.object({
        'searchCriteria[filterGroups][0][filters][0][field]': v.optional(v.string()),
        'searchCriteria[filterGroups][0][filters][0][value]': v.optional(v.string()),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': v.optional(v.string()),
        'searchCriteria[sortOrders][0][field]': v.optional(v.string()),
        'searchCriteria[sortOrders][0][direction]': v.optional(v.string()),
        'searchCriteria[pageSize]': v.optional(v.pipe(v.number(), v.integer())),
        'searchCriteria[currentPage]': v.optional(v.pipe(v.number(), v.integer())),
        storeId: v.pipe(v.number(), v.integer()),
        currencyCode: v.string(),
      }),
    )
    .output(CatalogDataProductRenderSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSets: t.procedure
    .input(
      v.object({
        attributeSet: EavDataAttributeSetInterfaceSchema,
        skeletonId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSetsAttributes: t.procedure
    .input(
      v.object({
        attributeCode: v.string(),
        attributeGroupId: v.pipe(v.number(), v.integer()),
        attributeSetId: v.pipe(v.number(), v.integer()),
        sortOrder: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSetsGroups: t.procedure
    .input(v.object({ group: EavDataAttributeGroupInterfaceSchema }))
    .output(EavDataAttributeGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsGroupsList: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(EavDataAttributeGroupSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsGroupsGroupId: t.procedure
    .input(v.object({ groupId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsSetsList: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(EavDataAttributeSetSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(v.object({ attributeSetId: v.pipe(v.number(), v.integer()) }))
    .output(EavDataAttributeSetInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(
      v.object({ attributeSetId: v.string(), attributeSet: EavDataAttributeSetInterfaceSchema }),
    )
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(v.object({ attributeSetId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsAttributeSetIdAttributes: t.procedure
    .input(v.object({ attributeSetId: v.string() }))
    .output(v.array(CatalogDataProductAttributeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCode: t.procedure
    .input(v.object({ attributeSetId: v.string(), attributeCode: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributeSetsAttributeSetIdGroups: t.procedure
    .input(v.object({ attributeSetId: v.string(), group: EavDataAttributeGroupInterfaceSchema }))
    .output(EavDataAttributeGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributes: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CatalogDataProductAttributeSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributes: t.procedure
    .input(v.object({ attribute: CatalogDataProductAttributeInterfaceSchema }))
    .output(CatalogDataProductAttributeInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesTypes: t.procedure
    .output(v.array(CatalogDataProductAttributeTypeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesAttributeCode: t.procedure
    .input(v.object({ attributeCode: v.string() }))
    .output(CatalogDataProductAttributeInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributesAttributeCode: t.procedure
    .input(
      v.object({
        attributeCode: v.string(),
        attribute: CatalogDataProductAttributeInterfaceSchema,
      }),
    )
    .output(CatalogDataProductAttributeInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributesAttributeCode: t.procedure
    .input(v.object({ attributeCode: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesAttributeCodeOptions: t.procedure
    .input(v.object({ attributeCode: v.string() }))
    .output(v.array(EavDataAttributeOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributesAttributeCodeOptions: t.procedure
    .input(v.object({ attributeCode: v.string(), option: EavDataAttributeOptionInterfaceSchema }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributesAttributeCodeOptionsOptionId: t.procedure
    .input(v.object({ attributeCode: v.string(), optionId: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsBasePrices: t.procedure
    .input(v.object({ prices: v.array(CatalogDataBasePriceInterfaceSchema) }))
    .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsBasePricesInformation: t.procedure
    .input(v.object({ skus: v.array(v.string()) }))
    .output(v.array(CatalogDataBasePriceInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCost: t.procedure
    .input(v.object({ prices: v.array(CatalogDataCostInterfaceSchema) }))
    .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCostDelete: t.procedure
    .input(v.object({ skus: v.array(v.string()) }))
    .output(v.pipe(v.boolean(), v.description('Will return True if deleted.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCostInformation: t.procedure
    .input(v.object({ skus: v.array(v.string()) }))
    .output(v.array(CatalogDataCostInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsDownloadableLinksSamplesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsDownloadableLinksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsLinksTypes: t.procedure
    .output(v.array(CatalogDataProductLinkTypeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsLinksTypeAttributes: t.procedure
    .input(v.object({ type: v.string() }))
    .output(v.array(CatalogDataProductLinkAttributeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsMediaTypesAttributeSetName: t.procedure
    .input(v.object({ attributeSetName: v.string() }))
    .output(
      v.pipe(
        v.array(CatalogDataProductAttributeInterfaceSchema),
        v.description('list of media attributes'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsOptions: t.procedure
    .input(v.object({ option: CatalogDataProductCustomOptionInterfaceSchema }))
    .output(CatalogDataProductCustomOptionInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsOptionsTypes: t.procedure
    .output(v.array(CatalogDataProductCustomOptionTypeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsOptionsOptionId: t.procedure
    .input(
      v.object({ optionId: v.string(), option: CatalogDataProductCustomOptionInterfaceSchema }),
    )
    .output(CatalogDataProductCustomOptionInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPrice: t.procedure
    .input(v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) }))
    .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPriceDelete: t.procedure
    .input(v.object({ prices: v.array(CatalogDataSpecialPriceInterfaceSchema) }))
    .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPriceInformation: t.procedure
    .input(v.object({ skus: v.array(v.string()) }))
    .output(v.array(CatalogDataSpecialPriceInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsTierPrices: t.procedure
    .input(v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }))
    .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPrices: t.procedure
    .input(v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }))
    .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPricesDelete: t.procedure
    .input(v.object({ prices: v.array(CatalogDataTierPriceInterfaceSchema) }))
    .output(v.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPricesInformation: t.procedure
    .input(v.object({ skus: v.array(v.string()) }))
    .output(v.array(CatalogDataTierPriceInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsTypes: t.procedure
    .output(v.array(CatalogDataProductTypeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsProductSkuStockItemsItemId: t.procedure
    .input(
      v.object({
        productSku: v.string(),
        itemId: v.string(),
        stockItem: CatalogInventoryDataStockItemInterfaceSchema,
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSku: t.procedure
    .input(
      v.object({
        sku: v.string(),
        editMode: v.optional(v.boolean()),
        storeId: v.optional(v.pipe(v.number(), v.integer())),
        forceReload: v.optional(v.boolean()),
      }),
    )
    .output(CatalogDataProductInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSku: t.procedure
    .input(
      v.object({
        sku: v.string(),
        product: CatalogDataProductInterfaceSchema,
        saveOptions: v.optional(v.boolean()),
      }),
    )
    .output(CatalogDataProductInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSku: t.procedure
    .input(v.object({ sku: v.string() }))
    .output(v.pipe(v.boolean(), v.description('Will returned True if deleted')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuDownloadableLinks: t.procedure
    .input(v.object({ sku: v.string() }))
    .output(v.array(DownloadableDataLinkInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuDownloadableLinks: t.procedure
    .input(
      v.object({
        sku: v.string(),
        isGlobalScopeContent: v.optional(v.boolean()),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuDownloadableLinksSamples: t.procedure
    .input(v.object({ sku: v.string() }))
    .output(v.array(DownloadableDataSampleInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuDownloadableLinksSamples: t.procedure
    .input(
      v.object({
        sku: v.string(),
        isGlobalScopeContent: v.optional(v.boolean()),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuDownloadableLinksSamplesId: t.procedure
    .input(
      v.object({
        sku: v.string(),
        id: v.string(),
        isGlobalScopeContent: v.optional(v.boolean()),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuDownloadableLinksId: t.procedure
    .input(
      v.object({
        sku: v.string(),
        id: v.string(),
        isGlobalScopeContent: v.optional(v.boolean()),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuGroupPricesCustomerGroupIdTiers: t.procedure
    .input(v.object({ sku: v.string(), customerGroupId: v.string() }))
    .output(v.array(CatalogDataProductTierPriceInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQty: t.procedure
    .input(v.object({ sku: v.string(), customerGroupId: v.string(), qty: v.number() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePrice: t.procedure
    .input(
      v.object({
        sku: v.string(),
        customerGroupId: v.string(),
        price: v.number(),
        qty: v.number(),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuLinks: t.procedure
    .input(v.object({ sku: v.string(), entity: CatalogDataProductLinkInterfaceSchema }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuLinks: t.procedure
    .input(v.object({ sku: v.string(), items: v.array(CatalogDataProductLinkInterfaceSchema) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuLinksType: t.procedure
    .input(v.object({ sku: v.string(), type: v.string() }))
    .output(v.array(CatalogDataProductLinkInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuLinksTypeLinkedProductSku: t.procedure
    .input(v.object({ sku: v.string(), type: v.string(), linkedProductSku: v.string() }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuMedia: t.procedure
    .input(v.object({ sku: v.string() }))
    .output(v.array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuMedia: t.procedure
    .input(
      v.object({
        sku: v.string(),
        entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('gallery entry ID')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuMediaEntryId: t.procedure
    .input(v.object({ sku: v.string(), entryId: v.pipe(v.number(), v.integer()) }))
    .output(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuMediaEntryId: t.procedure
    .input(
      v.object({
        sku: v.string(),
        entryId: v.string(),
        entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuMediaEntryId: t.procedure
    .input(v.object({ sku: v.string(), entryId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuOptions: t.procedure
    .input(v.object({ sku: v.string() }))
    .output(v.array(CatalogDataProductCustomOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuOptionsOptionId: t.procedure
    .input(v.object({ sku: v.string(), optionId: v.pipe(v.number(), v.integer()) }))
    .output(CatalogDataProductCustomOptionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuOptionsOptionId: t.procedure
    .input(v.object({ sku: v.string(), optionId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuWebsites: t.procedure
    .input(
      v.object({
        sku: v.string(),
        productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema,
      }),
    )
    .output(
      v.pipe(
        v.boolean(),
        v.description('will returned True if website successfully assigned to product'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuWebsites: t.procedure
    .input(
      v.object({
        sku: v.string(),
        productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema,
      }),
    )
    .output(
      v.pipe(
        v.boolean(),
        v.description('will returned True if website successfully assigned to product'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuWebsitesWebsiteId: t.procedure
    .input(v.object({ sku: v.string(), websiteId: v.pipe(v.number(), v.integer()) }))
    .output(
      v.pipe(
        v.boolean(),
        v.description('will returned True if website successfully unassigned from product'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RequisitionLists: t.procedure
    .input(v.object({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }))
    .output(RequisitionListDataRequisitionListInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Returns: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(RmaDataRmaSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Returns: t.procedure
    .input(v.object({ rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(RmaDataRmaInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RmaDataRmaInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReturnsId: t.procedure
    .input(v.object({ id: v.string(), rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(RmaDataRmaInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReturnsId: t.procedure
    .input(v.object({ id: v.string(), rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdComments: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RmaDataCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReturnsIdComments: t.procedure
    .input(v.object({ id: v.string(), data: RmaDataCommentInterfaceSchema }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdLabels: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdTrackingNumbers: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RmaDataTrackSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReturnsIdTrackingNumbers: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), track: RmaDataTrackInterfaceSchema }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReturnsIdTrackingNumbersTrackId: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), trackId: v.pipe(v.number(), v.integer()) }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadata: t.procedure
    .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataCustom: t.procedure
    .input(v.partial(v.object({ dataObjectClassName: v.string() })))
    .output(v.array(FrameworkMetadataObjectInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataFormFormCode: t.procedure
    .input(v.object({ formCode: v.string() }))
    .output(v.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataAttributeCode: t.procedure
    .input(v.object({ attributeCode: v.string() }))
    .output(CustomerDataAttributeMetadataInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RewardMineUseReward: t.procedure.output(v.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SalesRules: t.procedure
    .input(v.object({ rule: SalesRuleDataRuleInterfaceSchema }))
    .output(SalesRuleDataRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesRulesSearch: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SalesRuleDataRuleSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesRulesRuleId: t.procedure
    .input(v.object({ ruleId: v.pipe(v.number(), v.integer()) }))
    .output(SalesRuleDataRuleInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesRulesRuleId: t.procedure
    .input(v.object({ ruleId: v.string(), rule: SalesRuleDataRuleInterfaceSchema }))
    .output(SalesRuleDataRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SalesRulesRuleId: t.procedure
    .input(v.object({ ruleId: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Search: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[requestName]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(FrameworkSearchSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalog: t.procedure
    .input(v.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }))
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalog: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SharedCatalogDataSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SharedCatalogId: t.procedure
    .input(
      v.object({ id: v.string(), sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdAssignCategories: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        categories: v.array(CatalogDataCategoryInterfaceSchema),
      }),
    )
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdAssignProducts: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        products: v.array(CatalogDataProductInterfaceSchema),
      }),
    )
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogIdCategories: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(v.pipe(v.number(), v.integer())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogIdProducts: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdUnassignCategories: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        categories: v.array(CatalogDataCategoryInterfaceSchema),
      }),
    )
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdUnassignProducts: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        products: v.array(CatalogDataProductInterfaceSchema),
      }),
    )
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogSharedCatalogId: t.procedure
    .input(v.object({ sharedCatalogId: v.pipe(v.number(), v.integer()) }))
    .output(SharedCatalogDataSharedCatalogInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SharedCatalogSharedCatalogId: t.procedure
    .input(v.object({ sharedCatalogId: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.boolean(), v.description('true on success')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogSharedCatalogIdAssignCompanies: t.procedure
    .input(
      v.object({
        sharedCatalogId: v.pipe(v.number(), v.integer()),
        companies: v.array(CompanyDataCompanyInterfaceSchema),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogSharedCatalogIdCompanies: t.procedure
    .input(v.object({ sharedCatalogId: v.pipe(v.number(), v.integer()) }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogSharedCatalogIdUnassignCompanies: t.procedure
    .input(
      v.object({
        sharedCatalogId: v.pipe(v.number(), v.integer()),
        companies: v.array(CompanyDataCompanyInterfaceSchema),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Shipment: t.procedure
    .input(v.object({ entity: SalesDataShipmentInterfaceSchema }))
    .output(SalesDataShipmentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentTrack: t.procedure
    .input(v.object({ entity: SalesDataShipmentTrackInterfaceSchema }))
    .output(SalesDataShipmentTrackInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ShipmentTrackId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SalesDataShipmentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentIdComments: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SalesDataShipmentCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentIdComments: t.procedure
    .input(v.object({ id: v.string(), entity: SalesDataShipmentCommentInterfaceSchema }))
    .output(SalesDataShipmentCommentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentIdEmails: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentIdLabel: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.string(), v.description('Shipment label.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Shipments: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SalesDataShipmentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockItemsLowStock: t.procedure
    .input(
      v.object({
        scopeId: v.pipe(v.number(), v.integer()),
        qty: v.number(),
        currentPage: v.optional(v.pipe(v.number(), v.integer())),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CatalogInventoryDataStockItemCollectionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockItemsProductSku: t.procedure
    .input(
      v.object({ productSku: v.string(), scopeId: v.optional(v.pipe(v.number(), v.integer())) }),
    )
    .output(CatalogInventoryDataStockItemInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockStatusesProductSku: t.procedure
    .input(
      v.object({ productSku: v.string(), scopeId: v.optional(v.pipe(v.number(), v.integer())) }),
    )
    .output(CatalogInventoryDataStockStatusInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreStoreConfigs: t.procedure
    .input(v.partial(v.object({ storeCodes: v.array(v.string()) })))
    .output(v.array(StoreDataStoreConfigInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreStoreGroups: t.procedure.output(v.array(StoreDataGroupInterfaceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StoreStoreViews: t.procedure.output(v.array(StoreDataStoreInterfaceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StoreWebsites: t.procedure.output(v.array(StoreDataWebsiteInterfaceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TaxClasses: t.procedure
    .input(v.object({ taxClass: TaxDataTaxClassInterfaceSchema }))
    .output(v.pipe(v.string(), v.description('id for the newly created Tax class')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxClassesSearch: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(TaxDataTaxClassSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxClassesClassId: t.procedure
    .input(v.object({ classId: v.string(), taxClass: TaxDataTaxClassInterfaceSchema }))
    .output(v.pipe(v.string(), v.description('id for the newly created Tax class')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxClassesTaxClassId: t.procedure
    .input(v.object({ taxClassId: v.pipe(v.number(), v.integer()) }))
    .output(TaxDataTaxClassInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxClassesTaxClassId: t.procedure
    .input(v.object({ taxClassId: v.pipe(v.number(), v.integer()) }))
    .output(
      v.pipe(v.boolean(), v.description('True if the tax class was deleted, false otherwise')),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxRates: t.procedure
    .input(v.object({ taxRate: TaxDataTaxRateInterfaceSchema }))
    .output(TaxDataTaxRateInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRates: t.procedure
    .input(v.object({ taxRate: TaxDataTaxRateInterfaceSchema }))
    .output(TaxDataTaxRateInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRatesSearch: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(TaxDataTaxRateSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRatesRateId: t.procedure
    .input(v.object({ rateId: v.pipe(v.number(), v.integer()) }))
    .output(TaxDataTaxRateInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxRatesRateId: t.procedure
    .input(v.object({ rateId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxRules: t.procedure
    .input(v.object({ rule: TaxDataTaxRuleInterfaceSchema }))
    .output(TaxDataTaxRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRules: t.procedure
    .input(v.object({ rule: TaxDataTaxRuleInterfaceSchema }))
    .output(TaxDataTaxRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRulesSearch: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(TaxDataTaxRuleSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRulesRuleId: t.procedure
    .input(v.object({ ruleId: v.pipe(v.number(), v.integer()) }))
    .output(TaxDataTaxRuleInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxRulesRuleId: t.procedure
    .input(v.object({ ruleId: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Team: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CompanyDataTeamSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamCompanyId: t.procedure
    .input(
      v.object({
        companyId: v.pipe(v.number(), v.integer()),
        team: CompanyDataTeamInterfaceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamTeamId: t.procedure
    .input(v.object({ teamId: v.pipe(v.number(), v.integer()) }))
    .output(CompanyDataTeamInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TeamTeamId: t.procedure
    .input(v.object({ teamId: v.string(), team: CompanyDataTeamInterfaceSchema }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TeamTeamId: t.procedure
    .input(v.object({ teamId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TemandoRmaRmaIdShipments: t.procedure
    .input(
      v.object({ rmaId: v.pipe(v.number(), v.integer()), returnShipmentIds: v.array(v.string()) }),
    )
    .output(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of successfully assigned shipment IDs.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Transactions: t.procedure
    .input(
      v.partial(
        v.object({
          'searchCriteria[filterGroups][0][filters][0][field]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][value]': v.string(),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': v.string(),
          'searchCriteria[sortOrders][0][field]': v.string(),
          'searchCriteria[sortOrders][0][direction]': v.string(),
          'searchCriteria[pageSize]': v.pipe(v.number(), v.integer()),
          'searchCriteria[currentPage]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SalesDataTransactionSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SalesDataTransactionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorldpayGuestCartsCartIdPaymentInformation: t.procedure
    .input(
      v.object({
        cartId: v.string(),
        billingAddress: v.optional(QuoteDataAddressInterfaceSchema),
        email: v.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Order ID.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
