import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ addressId: z.int() }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AmazonBillingAddressAmazonOrderReferenceId: t.procedure
    .input(z.object({ amazonOrderReferenceId: z.string(), addressConsentToken: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AmazonShippingAddressAmazonOrderReferenceId: t.procedure
    .input(z.object({ amazonOrderReferenceId: z.string(), addressConsentToken: z.string() }))
    .output(z.string())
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
    .output(z.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAttributeAttributeCode: t.procedure
    .input(z.object({ attributeCode: z.string() }))
    .output(CustomerDataAttributeMetadataInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerCustom: t.procedure
    .input(z.object({ dataInterfaceName: z.string().exactOptional() }))
    .output(z.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerFormFormCode: t.procedure
    .input(z.object({ formCode: z.string() }))
    .output(z.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddress: t.procedure
    .output(z.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressAttributeAttributeCode: t.procedure
    .input(z.object({ attributeCode: z.string() }))
    .output(CustomerDataAttributeMetadataInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressCustom: t.procedure
    .input(z.object({ dataInterfaceName: z.string().exactOptional() }))
    .output(z.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressFormFormCode: t.procedure
    .input(z.object({ formCode: z.string() }))
    .output(z.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidDetailedStatus: t.procedure
    .input(z.object({ bulkUuid: z.string() }))
    .output(AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidOperationStatusStatus: t.procedure
    .input(z.object({ bulkUuid: z.string(), status: z.int() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidStatus: t.procedure
    .input(z.object({ bulkUuid: z.string() }))
    .output(AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleProductsOptionsAdd: t.procedure
    .input(z.object({ option: BundleDataOptionInterfaceSchema }))
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsOptionsTypes: t.procedure
    .output(z.array(BundleDataOptionTypeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BundleProductsOptionsOptionId: t.procedure
    .input(z.object({ optionId: z.string(), option: BundleDataOptionInterfaceSchema }))
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsProductSkuChildren: t.procedure
    .input(z.object({ productSku: z.string(), optionId: z.int().exactOptional() }))
    .output(z.array(BundleDataLinkInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BundleProductsSkuLinksId: t.procedure
    .input(
      z.object({ sku: z.string(), id: z.string(), linkedProduct: BundleDataLinkInterfaceSchema }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleProductsSkuLinksOptionId: t.procedure
    .input(
      z.object({
        sku: z.string(),
        optionId: z.int(),
        linkedProduct: BundleDataLinkInterfaceSchema,
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsSkuOptionsAll: t.procedure
    .input(z.object({ sku: z.string() }))
    .output(z.array(BundleDataOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsSkuOptionsOptionId: t.procedure
    .input(z.object({ sku: z.string(), optionId: z.int() }))
    .output(BundleDataOptionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleProductsSkuOptionsOptionId: t.procedure
    .input(z.object({ sku: z.string(), optionId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSku: t.procedure
    .input(z.object({ sku: z.string(), optionId: z.int(), childSku: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Carts: t.procedure.output(z.int().meta({ description: 'Cart ID.' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCode: t.procedure
    .input(z.object({ cartId: z.string(), giftCardCode: z.string() }))
    .output(z.number())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsGuestCartsCartIdGiftCards: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(z.object({ cartId: z.string(), giftCardCode: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsLicence: t.procedure
    .output(z.array(CheckoutAgreementsDataAgreementInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMine: t.procedure.output(QuoteDataCartInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1CartsMine: t.procedure
    .input(z.object({ quote: QuoteDataCartInterfaceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMine: t.procedure
    .output(
      z
        .int()
        .meta({
          description:
            'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineBalanceApply: t.procedure.output(z.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineBalanceUnapply: t.procedure.output(z.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CartsMineBillingAddress: t.procedure.output(QuoteDataAddressInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineBillingAddress: t.procedure
    .input(
      z.object({
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: z.boolean().exactOptional(),
      }),
    )
    .output(z.int().meta({ description: 'Address ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineCheckGiftCardGiftCardCode: t.procedure
    .input(z.object({ giftCardCode: z.string() }))
    .output(z.number())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineCheckoutFields: t.procedure
    .input(z.object({ serviceSelection: z.array(FrameworkAttributeInterfaceSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineCollectTotals: t.procedure
    .input(
      z.object({
        additionalData: QuoteDataTotalsAdditionalDataInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        shippingCarrierCode: z.string().meta({ description: 'The carrier code.' }).exactOptional(),
        shippingMethodCode: z
          .string()
          .meta({ description: 'The shipping method code.' })
          .exactOptional(),
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineCollectionPointSearchRequest: t.procedure
    .input(z.object({ countryId: z.string(), postcode: z.string() }))
    .output(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineCollectionPointSearchRequest: t.procedure.output(z.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CartsMineCollectionPointSearchResult: t.procedure
    .output(z.array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineCollectionPointSelect: t.procedure
    .input(z.object({ entityId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineCoupons: t.procedure
    .output(z.string().meta({ description: 'The coupon code data.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineCoupons: t.procedure.output(z.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1CartsMineCouponsCouponCode: t.procedure
    .input(z.object({ couponCode: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineDeliveryOption: t.procedure
    .input(z.object({ selectedOption: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineEstimateShippingMethods: t.procedure
    .input(z.object({ address: QuoteDataAddressInterfaceSchema }))
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineEstimateShippingMethodsByAddressId: t.procedure
    .input(z.object({ addressId: z.int().meta({ description: 'The estimate address id' }) }))
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineGiftMessage: t.procedure.output(GiftMessageDataMessageInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineGiftMessage: t.procedure
    .input(z.object({ giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineGiftMessageItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineGiftMessageItemId: t.procedure
    .input(z.object({ itemId: z.int(), giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineGiftCards: t.procedure
    .input(z.object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineGiftCardsGiftCardCode: t.procedure
    .input(z.object({ giftCardCode: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineItems: t.procedure
    .output(z.array(QuoteDataCartItemInterfaceSchema).meta({ description: 'Array of items.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineItems: t.procedure
    .input(z.object({ cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineItemsItemId: t.procedure
    .input(z.object({ itemId: z.string(), cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineItemsItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineOrder: t.procedure
    .input(z.object({ paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional() }))
    .output(z.int().meta({ description: 'Order ID.' }))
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
      z.object({
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(z.int().meta({ description: 'Order ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMinePaymentMethods: t.procedure
    .output(
      z
        .array(QuoteDataPaymentMethodInterfaceSchema)
        .meta({ description: 'Array of payment methods.' }),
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
    .input(z.object({ method: QuoteDataPaymentInterfaceSchema }))
    .output(z.string().meta({ description: 'redirect url or error message.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineSetPaymentInformation: t.procedure
    .input(
      z.object({
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(z.int().meta({ description: 'Order ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineShippingInformation: t.procedure
    .input(z.object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineShippingMethods: t.procedure
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineTotals: t.procedure.output(QuoteDataTotalsInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineTotalsInformation: t.procedure
    .input(z.object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }))
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsSearch: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(QuoteDataCartSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartId: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(QuoteDataCartInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartId: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        customerId: z.int().meta({ description: 'The customer ID.' }),
        storeId: z.int(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdBillingAddress: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(QuoteDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdBillingAddress: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: z.boolean().exactOptional(),
      }),
    )
    .output(z.int().meta({ description: 'Address ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdCoupons: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(z.string().meta({ description: 'The coupon code data.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdCoupons: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdCouponsCouponCode: t.procedure
    .input(z.object({ cartId: z.int(), couponCode: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdEstimateShippingMethods: t.procedure
    .input(z.object({ cartId: z.string(), address: QuoteDataAddressInterfaceSchema }))
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdEstimateShippingMethodsByAddressId: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        addressId: z.int().meta({ description: 'The estimate address id' }),
      }),
    )
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdGiftMessage: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdGiftMessage: t.procedure
    .input(z.object({ cartId: z.int(), giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdGiftMessageItemId: t.procedure
    .input(z.object({ cartId: z.int(), itemId: z.int() }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdGiftMessageItemId: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        itemId: z.int(),
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdGiftCards: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(z.object({ cartId: z.int(), giftCardCode: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdItems: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(z.array(QuoteDataCartItemInterfaceSchema).meta({ description: 'Array of items.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdItemsItemId: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        itemId: z.string(),
        cartItem: QuoteDataCartItemInterfaceSchema,
      }),
    )
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdItemsItemId: t.procedure
    .input(z.object({ cartId: z.int(), itemId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdOrder: t.procedure
    .input(
      z.object({ cartId: z.int(), paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional() }),
    )
    .output(z.int().meta({ description: 'Order ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdPaymentMethods: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(
      z
        .array(QuoteDataPaymentMethodInterfaceSchema)
        .meta({ description: 'Array of payment methods.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdSelectedPaymentMethod: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(QuoteDataPaymentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdSelectedPaymentMethod: t.procedure
    .input(z.object({ cartId: z.int(), method: QuoteDataPaymentInterfaceSchema }))
    .output(z.string().meta({ description: 'redirect url or error message.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdShippingInformation: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdShippingMethods: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdTotals: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(QuoteDataTotalsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdTotalsInformation: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsQuoteIdGiftCards: t.procedure
    .input(z.object({ quoteId: z.int() }))
    .output(GiftCardAccountDataGiftCardAccountInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsQuoteIdItems: t.procedure
    .input(z.object({ quoteId: z.string(), cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Categories: t.procedure
    .input(z.object({ rootCategoryId: z.int().exactOptional(), depth: z.int().exactOptional() }))
    .output(CatalogDataCategoryTreeInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Categories: t.procedure
    .input(z.object({ category: CatalogDataCategoryInterfaceSchema }))
    .output(CatalogDataCategoryInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributes: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CatalogDataCategoryAttributeSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributesAttributeCode: t.procedure
    .input(z.object({ attributeCode: z.string() }))
    .output(CatalogDataCategoryAttributeInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributesAttributeCodeOptions: t.procedure
    .input(z.object({ attributeCode: z.string() }))
    .output(z.array(EavDataAttributeOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesList: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CatalogDataCategorySearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesCategoryId: t.procedure
    .input(z.object({ categoryId: z.int(), storeId: z.int().exactOptional() }))
    .output(CatalogDataCategoryInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CategoriesCategoryId: t.procedure
    .input(z.object({ categoryId: z.int() }))
    .output(z.boolean().meta({ description: 'Will returned True if deleted' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesCategoryIdMove: t.procedure
    .input(z.object({ categoryId: z.int(), afterId: z.int().exactOptional(), parentId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesCategoryIdProducts: t.procedure
    .input(z.object({ categoryId: z.int() }))
    .output(z.array(CatalogDataCategoryProductLinkInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesCategoryIdProducts: t.procedure
    .input(
      z.object({
        categoryId: z.string(),
        productLink: CatalogDataCategoryProductLinkInterfaceSchema,
      }),
    )
    .output(z.boolean().meta({ description: 'will returned True if assigned' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CategoriesCategoryIdProducts: t.procedure
    .input(
      z.object({
        categoryId: z.string(),
        productLink: CatalogDataCategoryProductLinkInterfaceSchema,
      }),
    )
    .output(z.boolean().meta({ description: 'will returned True if assigned' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CategoriesCategoryIdProductsSku: t.procedure
    .input(z.object({ categoryId: z.string(), sku: z.string() }))
    .output(
      z.boolean().meta({ description: 'will returned True if products successfully deleted' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesId: t.procedure
    .input(z.object({ id: z.string(), category: CatalogDataCategoryInterfaceSchema }))
    .output(CatalogDataCategoryInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CmsBlock: t.procedure
    .input(z.object({ block: CmsDataBlockInterfaceSchema }))
    .output(CmsDataBlockInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsBlockSearch: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CmsDataBlockSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsBlockBlockId: t.procedure
    .input(z.object({ blockId: z.int() }))
    .output(CmsDataBlockInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CmsBlockBlockId: t.procedure
    .input(z.object({ blockId: z.int() }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CmsBlockId: t.procedure
    .input(z.object({ id: z.string(), block: CmsDataBlockInterfaceSchema }))
    .output(CmsDataBlockInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CmsPage: t.procedure
    .input(z.object({ page: CmsDataPageInterfaceSchema }))
    .output(CmsDataPageInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsPageSearch: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CmsDataPageSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CmsPageId: t.procedure
    .input(z.object({ id: z.string(), page: CmsDataPageInterfaceSchema }))
    .output(CmsDataPageInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsPagePageId: t.procedure
    .input(z.object({ pageId: z.int() }))
    .output(CmsDataPageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CmsPagePageId: t.procedure
    .input(z.object({ pageId: z.int() }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Company: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CompanyDataCompanySearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Company: t.procedure
    .input(z.object({ company: CompanyDataCompanyInterfaceSchema }))
    .output(CompanyDataCompanyInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyAssignRoles: t.procedure
    .input(z.object({ roles: z.array(CompanyDataRoleInterfaceSchema), userId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRole: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CompanyDataRoleSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyRole: t.procedure
    .input(z.object({ role: CompanyDataRoleInterfaceSchema }))
    .output(CompanyDataRoleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyRoleId: t.procedure
    .input(z.object({ id: z.string(), role: CompanyDataRoleInterfaceSchema }))
    .output(CompanyDataRoleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRoleRoleId: t.procedure
    .input(z.object({ roleId: z.int() }))
    .output(CompanyDataRoleInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CompanyRoleRoleId: t.procedure
    .input(z.object({ roleId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRoleRoleIdUsers: t.procedure
    .input(z.object({ roleId: z.int() }))
    .output(z.array(CustomerDataCustomerInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCompanyId: t.procedure
    .input(z.object({ companyId: z.int() }))
    .output(CompanyDataCompanyInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCompanyId: t.procedure
    .input(z.object({ companyId: z.string(), company: CompanyDataCompanyInterfaceSchema }))
    .output(CompanyDataCompanyInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CompanyCompanyId: t.procedure
    .input(z.object({ companyId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCredits: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CompanyCreditDataCreditLimitSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsCompanyCompanyId: t.procedure
    .input(z.object({ companyId: z.int() }))
    .output(CompanyCreditDataCreditLimitInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsHistory: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CompanyCreditDataHistorySearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCreditsHistoryHistoryId: t.procedure
    .input(
      z.object({
        historyId: z.int(),
        comment: z.string().meta({ description: '[optional]' }).exactOptional(),
        purchaseOrder: z.string().meta({ description: '[optional]' }).exactOptional(),
      }),
    )
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsCreditId: t.procedure
    .input(z.object({ creditId: z.int(), reload: z.boolean().exactOptional() }))
    .output(CompanyCreditDataCreditLimitInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyCreditsCreditIdDecreaseBalance: t.procedure
    .input(
      z.object({
        creditId: z.int(),
        comment: z.string().meta({ description: '[optional]' }).exactOptional(),
        currency: z.string(),
        operationType: z.int(),
        options: CompanyCreditDataCreditBalanceOptionsInterfaceSchema.exactOptional(),
        value: z.number(),
      }),
    )
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyCreditsCreditIdIncreaseBalance: t.procedure
    .input(
      z.object({
        creditId: z.int(),
        comment: z.string().meta({ description: '[optional]' }).exactOptional(),
        currency: z.string(),
        operationType: z.int(),
        options: CompanyCreditDataCreditBalanceOptionsInterfaceSchema.exactOptional(),
        value: z.number(),
      }),
    )
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCreditsId: t.procedure
    .input(z.object({ id: z.string(), creditLimit: CompanyCreditDataCreditLimitInterfaceSchema }))
    .output(CompanyCreditDataCreditLimitInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurableProductsVariation: t.procedure
    .input(
      z.object({
        options: z.array(ConfigurableProductDataOptionInterfaceSchema),
        product: CatalogDataProductInterfaceSchema,
      }),
    )
    .output(z.array(CatalogDataProductInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigurableProductsSkuChild: t.procedure
    .input(z.object({ sku: z.string(), childSku: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuChildren: t.procedure
    .input(z.object({ sku: z.string() }))
    .output(z.array(CatalogDataProductInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurableProductsSkuChildrenChildSku: t.procedure
    .input(z.object({ sku: z.string(), childSku: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigurableProductsSkuOptions: t.procedure
    .input(z.object({ sku: z.string(), option: ConfigurableProductDataOptionInterfaceSchema }))
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuOptionsAll: t.procedure
    .input(z.object({ sku: z.string() }))
    .output(z.array(ConfigurableProductDataOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(z.object({ sku: z.string(), id: z.int() }))
    .output(ConfigurableProductDataOptionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(
      z.object({
        sku: z.string(),
        id: z.string(),
        option: ConfigurableProductDataOptionInterfaceSchema,
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(z.object({ sku: z.string(), id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Coupons: t.procedure
    .input(z.object({ coupon: SalesRuleDataCouponInterfaceSchema }))
    .output(SalesRuleDataCouponInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsDeleteByCodes: t.procedure
    .input(
      z.object({ codes: z.array(z.string()), ignoreInvalidCoupons: z.boolean().exactOptional() }),
    )
    .output(SalesRuleDataCouponMassDeleteResultInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsDeleteByIds: t.procedure
    .input(z.object({ ids: z.array(z.int()), ignoreInvalidCoupons: z.boolean().exactOptional() }))
    .output(SalesRuleDataCouponMassDeleteResultInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsGenerate: t.procedure
    .input(z.object({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CouponsSearch: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(SalesRuleDataCouponSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CouponsCouponId: t.procedure
    .input(z.object({ couponId: z.int() }))
    .output(SalesRuleDataCouponInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CouponsCouponId: t.procedure
    .input(z.object({ couponId: z.string(), coupon: SalesRuleDataCouponInterfaceSchema }))
    .output(SalesRuleDataCouponInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CouponsCouponId: t.procedure
    .input(z.object({ couponId: z.int() }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Creditmemo: t.procedure
    .input(z.object({ entity: SalesDataCreditmemoInterfaceSchema }))
    .output(SalesDataCreditmemoInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoRefund: t.procedure
    .input(
      z.object({
        creditmemo: SalesDataCreditmemoInterfaceSchema,
        offlineRequested: z.boolean().exactOptional(),
      }),
    )
    .output(SalesDataCreditmemoInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemoId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SalesDataCreditmemoInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemoId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemoIdComments: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SalesDataCreditmemoCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoIdComments: t.procedure
    .input(z.object({ id: z.string(), entity: SalesDataCreditmemoCommentInterfaceSchema }))
    .output(SalesDataCreditmemoCommentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoIdEmails: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Creditmemos: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(SalesDataCreditmemoSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerGroups: t.procedure
    .input(z.object({ group: CustomerDataGroupInterfaceSchema }))
    .output(CustomerDataGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsDefault: t.procedure
    .input(z.object({ storeId: z.int().exactOptional() }))
    .output(CustomerDataGroupInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomerGroupsDefaultId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsDefaultStoreId: t.procedure
    .input(z.object({ storeId: z.int() }))
    .output(CustomerDataGroupInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsSearch: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CustomerDataGroupSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CustomerDataGroupInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomerGroupsId: t.procedure
    .input(z.object({ id: z.string(), group: CustomerDataGroupInterfaceSchema }))
    .output(CustomerDataGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomerGroupsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsIdPermissions: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Customers: t.procedure
    .input(
      z.object({
        customer: CustomerDataCustomerInterfaceSchema,
        password: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersAddressesAddressId: t.procedure
    .input(z.object({ addressId: z.int() }))
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersConfirm: t.procedure
    .input(
      z.object({ email: z.string(), redirectUrl: z.string().exactOptional(), websiteId: z.int() }),
    )
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersIsEmailAvailable: t.procedure
    .input(
      z.object({
        customerEmail: z.string(),
        websiteId: z
          .int()
          .meta({ description: 'If not set, will use the current websiteId' })
          .exactOptional(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersMe: t.procedure.output(CustomerDataCustomerInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1CustomersMe: t.procedure
    .input(
      z.object({
        customer: CustomerDataCustomerInterfaceSchema,
        passwordHash: z.string().exactOptional(),
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersMeActivate: t.procedure
    .input(z.object({ confirmationKey: z.string() }))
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
    .input(z.object({ currentPassword: z.string(), newPassword: z.string() }))
    .output(z.boolean().meta({ description: 'true on success' }))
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
      z.object({ email: z.string(), template: z.string(), websiteId: z.int().exactOptional() }),
    )
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersResetPassword: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({
            description: 'If empty value given then the customer will be matched by the RP token.',
          }),
        newPassword: z.string(),
        resetToken: z.string(),
      }),
    )
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersSearch: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CustomerDataCustomerSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersValidate: t.procedure
    .input(z.object({ customer: CustomerDataCustomerInterfaceSchema }))
    .output(CustomerDataValidationResultsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerId: t.procedure
    .input(z.object({ customerId: z.int() }))
    .output(CustomerDataCustomerInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersCustomerId: t.procedure
    .input(
      z.object({
        customerId: z.string(),
        customer: CustomerDataCustomerInterfaceSchema,
        passwordHash: z.string().exactOptional(),
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerId: t.procedure
    .input(z.object({ customerId: z.int() }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdBillingAddress: t.procedure
    .input(z.object({ customerId: z.int() }))
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerIdCarts: t.procedure
    .input(z.object({ customerId: z.int() }))
    .output(
      z
        .int()
        .meta({
          description:
            'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdConfirm: t.procedure
    .input(z.object({ customerId: z.int() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkToken: t.procedure
    .input(z.object({ customerId: z.int(), resetPasswordLinkToken: z.string() }))
    .output(z.boolean().meta({ description: 'True if the token is valid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdPermissionsReadonly: t.procedure
    .input(z.object({ customerId: z.int() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdShippingAddress: t.procedure
    .input(z.object({ customerId: z.int() }))
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersEmailActivate: t.procedure
    .input(z.object({ email: z.string(), confirmationKey: z.string() }))
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCountries: t.procedure
    .output(z.array(DirectoryDataCountryInformationInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCountriesCountryId: t.procedure
    .input(z.object({ countryId: z.string() }))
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
      z.object({
        attributeSet: EavDataAttributeSetInterfaceSchema,
        entityTypeCode: z.string(),
        skeletonId: z.int(),
      }),
    )
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EavAttributeSetsList: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(EavDataAttributeSetSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EavAttributeSetsAttributeSetId: t.procedure
    .input(z.object({ attributeSetId: z.int() }))
    .output(EavDataAttributeSetInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EavAttributeSetsAttributeSetId: t.procedure
    .input(
      z.object({ attributeSetId: z.string(), attributeSet: EavDataAttributeSetInterfaceSchema }),
    )
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EavAttributeSetsAttributeSetId: t.procedure
    .input(z.object({ attributeSetId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GiftWrappings: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(GiftWrappingDataWrappingSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GiftWrappings: t.procedure
    .input(
      z.object({ data: GiftWrappingDataWrappingInterfaceSchema, storeId: z.int().exactOptional() }),
    )
    .output(GiftWrappingDataWrappingInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GiftWrappingsId: t.procedure
    .input(z.object({ id: z.int(), storeId: z.int().exactOptional() }))
    .output(GiftWrappingDataWrappingInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GiftWrappingsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GiftWrappingsWrappingId: t.procedure
    .input(
      z.object({
        wrappingId: z.string(),
        data: GiftWrappingDataWrappingInterfaceSchema,
        storeId: z.int().exactOptional(),
      }),
    )
    .output(GiftWrappingDataWrappingInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GiftregistryMineEstimateShippingMethods: t.procedure
    .input(z.object({ registryId: z.int().meta({ description: 'The estimate registry id' }) }))
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCarts: t.procedure
    .output(z.string().meta({ description: 'Cart ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartId: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(QuoteDataCartInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartId: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        customerId: z.int().meta({ description: 'The customer ID.' }),
        storeId: z.int(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdBillingAddress: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(QuoteDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdBillingAddress: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: z.boolean().exactOptional(),
      }),
    )
    .output(z.int().meta({ description: 'Address ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdCheckoutFields: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        serviceSelection: z.array(FrameworkAttributeInterfaceSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCollectTotals: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        additionalData: QuoteDataTotalsAdditionalDataInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        shippingCarrierCode: z.string().meta({ description: 'The carrier code.' }).exactOptional(),
        shippingMethodCode: z
          .string()
          .meta({ description: 'The shipping method code.' })
          .exactOptional(),
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCollectionPointSearchRequest: t.procedure
    .input(z.object({ cartId: z.string(), countryId: z.string(), postcode: z.string() }))
    .output(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdCollectionPointSearchRequest: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdCollectionPointSearchResult: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(z.array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdCollectionPointSelect: t.procedure
    .input(z.object({ cartId: z.string(), entityId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdCoupons: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(z.string().meta({ description: 'The coupon code data.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdCoupons: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCouponsCouponCode: t.procedure
    .input(z.object({ cartId: z.string(), couponCode: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdDeliveryOption: t.procedure
    .input(z.object({ cartId: z.string(), selectedOption: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdEstimateShippingMethods: t.procedure
    .input(z.object({ cartId: z.string(), address: QuoteDataAddressInterfaceSchema }))
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdGiftMessage: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdGiftMessage: t.procedure
    .input(z.object({ cartId: z.string(), giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdGiftMessageItemId: t.procedure
    .input(z.object({ cartId: z.string(), itemId: z.int() }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdGiftMessageItemId: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        itemId: z.int(),
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdItems: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(z.array(QuoteDataCartItemInterfaceSchema).meta({ description: 'Array of items.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdItems: t.procedure
    .input(z.object({ cartId: z.string(), cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdItemsItemId: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        itemId: z.string(),
        cartItem: QuoteDataCartItemInterfaceSchema,
      }),
    )
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdItemsItemId: t.procedure
    .input(z.object({ cartId: z.string(), itemId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdOrder: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema.exactOptional(),
      }),
    )
    .output(z.int().meta({ description: 'Order ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdPaymentInformation: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdPaymentInformation: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        email: z.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(z.int().meta({ description: 'Order ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdPaymentMethods: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(
      z
        .array(QuoteDataPaymentMethodInterfaceSchema)
        .meta({ description: 'Array of payment methods.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdSelectedPaymentMethod: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(QuoteDataPaymentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdSelectedPaymentMethod: t.procedure
    .input(z.object({ cartId: z.string(), method: QuoteDataPaymentInterfaceSchema }))
    .output(z.int().meta({ description: 'Payment method ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdSetPaymentInformation: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        email: z.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(z.int().meta({ description: 'Order ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdShippingInformation: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdShippingMethods: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdTotals: t.procedure
    .input(z.object({ cartId: z.string() }))
    .output(QuoteDataTotalsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdTotalsInformation: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestGiftregistryCartIdEstimateShippingMethods: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        registryId: z.int().meta({ description: 'The estimate registry id' }),
      }),
    )
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1HierarchyMoveId: t.procedure
    .input(z.object({ id: z.int(), newParentId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HierarchyId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(CompanyDataHierarchyInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationAdminToken: t.procedure
    .input(z.object({ password: z.string(), username: z.string() }))
    .output(z.string().meta({ description: 'Token created' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationCustomerToken: t.procedure
    .input(z.object({ password: z.string(), username: z.string() }))
    .output(z.string().meta({ description: 'Token created' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoiceInvoiceIdRefund: t.procedure
    .input(
      z.object({
        invoiceId: z.int(),
        appendComment: z.boolean().exactOptional(),
        arguments: SalesDataCreditmemoCreationArgumentsInterfaceSchema.exactOptional(),
        comment: SalesDataCreditmemoCommentCreationInterfaceSchema.exactOptional(),
        isOnline: z.boolean().exactOptional(),
        items: z.array(SalesDataCreditmemoItemCreationInterfaceSchema).exactOptional(),
        notify: z.boolean().exactOptional(),
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invoices: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(SalesDataInvoiceSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invoices: t.procedure
    .input(z.object({ entity: SalesDataInvoiceInterfaceSchema }))
    .output(SalesDataInvoiceInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesComments: t.procedure
    .input(z.object({ entity: SalesDataInvoiceCommentInterfaceSchema }))
    .output(SalesDataInvoiceCommentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SalesDataInvoiceInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdCapture: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesIdComments: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SalesDataInvoiceCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdEmails: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdVoid: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Modules: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1NegotiableCartsCartIdBillingAddress: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(QuoteDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdBillingAddress: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        address: QuoteDataAddressInterfaceSchema,
        useForShipping: z.boolean().exactOptional(),
      }),
    )
    .output(z.int().meta({ description: 'Address ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NegotiableCartsCartIdCoupons: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableCartsCartIdCouponsCouponCode: t.procedure
    .input(z.object({ cartId: z.int(), couponCode: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdEstimateShippingMethods: t.procedure
    .input(z.object({ cartId: z.string(), address: QuoteDataAddressInterfaceSchema }))
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressId: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        addressId: z.int().meta({ description: 'The estimate address id' }),
      }),
    )
    .output(
      z
        .array(QuoteDataShippingMethodInterfaceSchema)
        .meta({ description: 'An array of shipping methods.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdGiftCards: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NegotiableCartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(z.object({ cartId: z.int(), giftCardCode: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableCartsCartIdPaymentInformation: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdPaymentInformation: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(z.int().meta({ description: 'Order ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdSetPaymentInformation: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(z.int().meta({ description: 'Order ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdShippingInformation: t.procedure
    .input(
      z.object({
        cartId: z.int(),
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableCartsCartIdTotals: t.procedure
    .input(z.object({ cartId: z.int() }))
    .output(QuoteDataTotalsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableQuoteAttachmentContent: t.procedure
    .input(z.object({ attachmentIds: z.array(z.int()) }))
    .output(z.array(NegotiableQuoteDataAttachmentContentInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteDecline: t.procedure
    .input(z.object({ quoteId: z.int(), reason: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuotePricesUpdated: t.procedure
    .input(z.object({ quoteIds: z.array(z.int()) }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteRequest: t.procedure
    .input(
      z.object({
        comment: z.string().exactOptional(),
        files: z.array(NegotiableQuoteDataAttachmentContentInterfaceSchema).exactOptional(),
        quoteId: z.int(),
        quoteName: z.string(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteSubmitToCustomer: t.procedure
    .input(
      z.object({
        comment: z.string().exactOptional(),
        files: z.array(NegotiableQuoteDataAttachmentContentInterfaceSchema).exactOptional(),
        quoteId: z.int(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableQuoteQuoteId: t.procedure
    .input(z.object({ quoteId: z.string(), quote: QuoteDataCartInterfaceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableQuoteQuoteIdComments: t.procedure
    .input(z.object({ quoteId: z.int() }))
    .output(
      z
        .array(NegotiableQuoteDataCommentInterfaceSchema)
        .meta({ description: 'An array of quote comments.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableQuoteQuoteIdShippingMethod: t.procedure
    .input(
      z.object({
        quoteId: z.int(),
        shippingMethod: z.string().meta({ description: 'The shipping method code.' }),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdInvoice: t.procedure
    .input(
      z.object({
        orderId: z.int(),
        appendComment: z.boolean().exactOptional(),
        arguments: SalesDataInvoiceCreationArgumentsInterfaceSchema.exactOptional(),
        capture: z.boolean().exactOptional(),
        comment: SalesDataInvoiceCommentCreationInterfaceSchema.exactOptional(),
        items: z.array(SalesDataInvoiceItemCreationInterfaceSchema).exactOptional(),
        notify: z.boolean().exactOptional(),
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdRefund: t.procedure
    .input(
      z.object({
        orderId: z.int(),
        appendComment: z.boolean().exactOptional(),
        arguments: SalesDataCreditmemoCreationArgumentsInterfaceSchema.exactOptional(),
        comment: SalesDataCreditmemoCommentCreationInterfaceSchema.exactOptional(),
        items: z.array(SalesDataCreditmemoItemCreationInterfaceSchema).exactOptional(),
        notify: z.boolean().exactOptional(),
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdShip: t.procedure
    .input(
      z.object({
        orderId: z.int(),
        appendComment: z.boolean().exactOptional(),
        arguments: SalesDataShipmentCreationArgumentsInterfaceSchema.exactOptional(),
        comment: SalesDataShipmentCommentCreationInterfaceSchema.exactOptional(),
        items: z.array(SalesDataShipmentItemCreationInterfaceSchema).exactOptional(),
        notify: z.boolean().exactOptional(),
        packages: z.array(SalesDataShipmentPackageCreationInterfaceSchema).exactOptional(),
        tracks: z.array(SalesDataShipmentTrackCreationInterfaceSchema).exactOptional(),
      }),
    )
    .output(z.int().meta({ description: 'Id of created Shipment.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Orders: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(SalesDataOrderSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Orders: t.procedure
    .input(z.object({ entity: SalesDataOrderInterfaceSchema }))
    .output(SalesDataOrderInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersCreate: t.procedure
    .input(z.object({ entity: SalesDataOrderInterfaceSchema }))
    .output(SalesDataOrderInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersItems: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(SalesDataOrderItemSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersItemsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SalesDataOrderItemInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SalesDataOrderInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdCancel: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersIdComments: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SalesDataOrderStatusHistorySearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdComments: t.procedure
    .input(z.object({ id: z.int(), statusHistory: SalesDataOrderStatusHistoryInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdEmails: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdHold: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersIdStatuses: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.string().meta({ description: 'Order status.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdUnhold: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersParentId: t.procedure
    .input(z.object({ parent_id: z.string(), entity: SalesDataOrderAddressInterfaceSchema }))
    .output(SalesDataOrderAddressInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Products: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CatalogDataProductSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Products: t.procedure
    .input(
      z.object({
        product: CatalogDataProductInterfaceSchema,
        saveOptions: z.boolean().exactOptional(),
      }),
    )
    .output(CatalogDataProductInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsRenderInfo: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
        storeId: z.int(),
        currencyCode: z.string(),
      }),
    )
    .output(CatalogDataProductRenderSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSets: t.procedure
    .input(z.object({ attributeSet: EavDataAttributeSetInterfaceSchema, skeletonId: z.int() }))
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSetsAttributes: t.procedure
    .input(
      z.object({
        attributeCode: z.string(),
        attributeGroupId: z.int(),
        attributeSetId: z.int(),
        sortOrder: z.int(),
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSetsGroups: t.procedure
    .input(z.object({ group: EavDataAttributeGroupInterfaceSchema }))
    .output(EavDataAttributeGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsGroupsList: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(EavDataAttributeGroupSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsGroupsGroupId: t.procedure
    .input(z.object({ groupId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsSetsList: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(EavDataAttributeSetSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(z.object({ attributeSetId: z.int() }))
    .output(EavDataAttributeSetInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(
      z.object({ attributeSetId: z.string(), attributeSet: EavDataAttributeSetInterfaceSchema }),
    )
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(z.object({ attributeSetId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsAttributeSetIdAttributes: t.procedure
    .input(z.object({ attributeSetId: z.string() }))
    .output(z.array(CatalogDataProductAttributeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCode: t.procedure
    .input(z.object({ attributeSetId: z.string(), attributeCode: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributeSetsAttributeSetIdGroups: t.procedure
    .input(z.object({ attributeSetId: z.string(), group: EavDataAttributeGroupInterfaceSchema }))
    .output(EavDataAttributeGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributes: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CatalogDataProductAttributeSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributes: t.procedure
    .input(z.object({ attribute: CatalogDataProductAttributeInterfaceSchema }))
    .output(CatalogDataProductAttributeInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesTypes: t.procedure
    .output(z.array(CatalogDataProductAttributeTypeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesAttributeCode: t.procedure
    .input(z.object({ attributeCode: z.string() }))
    .output(CatalogDataProductAttributeInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributesAttributeCode: t.procedure
    .input(
      z.object({
        attributeCode: z.string(),
        attribute: CatalogDataProductAttributeInterfaceSchema,
      }),
    )
    .output(CatalogDataProductAttributeInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributesAttributeCode: t.procedure
    .input(z.object({ attributeCode: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesAttributeCodeOptions: t.procedure
    .input(z.object({ attributeCode: z.string() }))
    .output(z.array(EavDataAttributeOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributesAttributeCodeOptions: t.procedure
    .input(z.object({ attributeCode: z.string(), option: EavDataAttributeOptionInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributesAttributeCodeOptionsOptionId: t.procedure
    .input(z.object({ attributeCode: z.string(), optionId: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsBasePrices: t.procedure
    .input(z.object({ prices: z.array(CatalogDataBasePriceInterfaceSchema) }))
    .output(z.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsBasePricesInformation: t.procedure
    .input(z.object({ skus: z.array(z.string()) }))
    .output(z.array(CatalogDataBasePriceInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCost: t.procedure
    .input(z.object({ prices: z.array(CatalogDataCostInterfaceSchema) }))
    .output(z.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCostDelete: t.procedure
    .input(z.object({ skus: z.array(z.string()) }))
    .output(z.boolean().meta({ description: 'Will return True if deleted.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCostInformation: t.procedure
    .input(z.object({ skus: z.array(z.string()) }))
    .output(z.array(CatalogDataCostInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsDownloadableLinksSamplesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsDownloadableLinksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsLinksTypes: t.procedure
    .output(z.array(CatalogDataProductLinkTypeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsLinksTypeAttributes: t.procedure
    .input(z.object({ type: z.string() }))
    .output(z.array(CatalogDataProductLinkAttributeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsMediaTypesAttributeSetName: t.procedure
    .input(z.object({ attributeSetName: z.string() }))
    .output(
      z
        .array(CatalogDataProductAttributeInterfaceSchema)
        .meta({ description: 'list of media attributes' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsOptions: t.procedure
    .input(z.object({ option: CatalogDataProductCustomOptionInterfaceSchema }))
    .output(CatalogDataProductCustomOptionInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsOptionsTypes: t.procedure
    .output(z.array(CatalogDataProductCustomOptionTypeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsOptionsOptionId: t.procedure
    .input(
      z.object({ optionId: z.string(), option: CatalogDataProductCustomOptionInterfaceSchema }),
    )
    .output(CatalogDataProductCustomOptionInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPrice: t.procedure
    .input(z.object({ prices: z.array(CatalogDataSpecialPriceInterfaceSchema) }))
    .output(z.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPriceDelete: t.procedure
    .input(z.object({ prices: z.array(CatalogDataSpecialPriceInterfaceSchema) }))
    .output(z.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPriceInformation: t.procedure
    .input(z.object({ skus: z.array(z.string()) }))
    .output(z.array(CatalogDataSpecialPriceInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsTierPrices: t.procedure
    .input(z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) }))
    .output(z.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPrices: t.procedure
    .input(z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) }))
    .output(z.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPricesDelete: t.procedure
    .input(z.object({ prices: z.array(CatalogDataTierPriceInterfaceSchema) }))
    .output(z.array(CatalogDataPriceUpdateResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPricesInformation: t.procedure
    .input(z.object({ skus: z.array(z.string()) }))
    .output(z.array(CatalogDataTierPriceInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsTypes: t.procedure
    .output(z.array(CatalogDataProductTypeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsProductSkuStockItemsItemId: t.procedure
    .input(
      z.object({
        productSku: z.string(),
        itemId: z.string(),
        stockItem: CatalogInventoryDataStockItemInterfaceSchema,
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSku: t.procedure
    .input(
      z.object({
        sku: z.string(),
        editMode: z.boolean().exactOptional(),
        storeId: z.int().exactOptional(),
        forceReload: z.boolean().exactOptional(),
      }),
    )
    .output(CatalogDataProductInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSku: t.procedure
    .input(
      z.object({
        sku: z.string(),
        product: CatalogDataProductInterfaceSchema,
        saveOptions: z.boolean().exactOptional(),
      }),
    )
    .output(CatalogDataProductInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSku: t.procedure
    .input(z.object({ sku: z.string() }))
    .output(z.boolean().meta({ description: 'Will returned True if deleted' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuDownloadableLinks: t.procedure
    .input(z.object({ sku: z.string() }))
    .output(z.array(DownloadableDataLinkInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuDownloadableLinks: t.procedure
    .input(
      z.object({
        sku: z.string(),
        isGlobalScopeContent: z.boolean().exactOptional(),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuDownloadableLinksSamples: t.procedure
    .input(z.object({ sku: z.string() }))
    .output(z.array(DownloadableDataSampleInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuDownloadableLinksSamples: t.procedure
    .input(
      z.object({
        sku: z.string(),
        isGlobalScopeContent: z.boolean().exactOptional(),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuDownloadableLinksSamplesId: t.procedure
    .input(
      z.object({
        sku: z.string(),
        id: z.string(),
        isGlobalScopeContent: z.boolean().exactOptional(),
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuDownloadableLinksId: t.procedure
    .input(
      z.object({
        sku: z.string(),
        id: z.string(),
        isGlobalScopeContent: z.boolean().exactOptional(),
        link: DownloadableDataLinkInterfaceSchema,
      }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuGroupPricesCustomerGroupIdTiers: t.procedure
    .input(z.object({ sku: z.string(), customerGroupId: z.string() }))
    .output(z.array(CatalogDataProductTierPriceInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQty: t.procedure
    .input(z.object({ sku: z.string(), customerGroupId: z.string(), qty: z.number() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePrice: t.procedure
    .input(
      z.object({
        sku: z.string(),
        customerGroupId: z.string(),
        price: z.number(),
        qty: z.number(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuLinks: t.procedure
    .input(z.object({ sku: z.string(), entity: CatalogDataProductLinkInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuLinks: t.procedure
    .input(z.object({ sku: z.string(), items: z.array(CatalogDataProductLinkInterfaceSchema) }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuLinksType: t.procedure
    .input(z.object({ sku: z.string(), type: z.string() }))
    .output(z.array(CatalogDataProductLinkInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuLinksTypeLinkedProductSku: t.procedure
    .input(z.object({ sku: z.string(), type: z.string(), linkedProductSku: z.string() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuMedia: t.procedure
    .input(z.object({ sku: z.string() }))
    .output(z.array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuMedia: t.procedure
    .input(
      z.object({
        sku: z.string(),
        entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
      }),
    )
    .output(z.int().meta({ description: 'gallery entry ID' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuMediaEntryId: t.procedure
    .input(z.object({ sku: z.string(), entryId: z.int() }))
    .output(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuMediaEntryId: t.procedure
    .input(
      z.object({
        sku: z.string(),
        entryId: z.string(),
        entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuMediaEntryId: t.procedure
    .input(z.object({ sku: z.string(), entryId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuOptions: t.procedure
    .input(z.object({ sku: z.string() }))
    .output(z.array(CatalogDataProductCustomOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuOptionsOptionId: t.procedure
    .input(z.object({ sku: z.string(), optionId: z.int() }))
    .output(CatalogDataProductCustomOptionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuOptionsOptionId: t.procedure
    .input(z.object({ sku: z.string(), optionId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuWebsites: t.procedure
    .input(
      z.object({
        sku: z.string(),
        productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema,
      }),
    )
    .output(
      z
        .boolean()
        .meta({ description: 'will returned True if website successfully assigned to product' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuWebsites: t.procedure
    .input(
      z.object({
        sku: z.string(),
        productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema,
      }),
    )
    .output(
      z
        .boolean()
        .meta({ description: 'will returned True if website successfully assigned to product' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuWebsitesWebsiteId: t.procedure
    .input(z.object({ sku: z.string(), websiteId: z.int() }))
    .output(
      z
        .boolean()
        .meta({
          description: 'will returned True if website successfully unassigned from product',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RequisitionLists: t.procedure
    .input(z.object({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }))
    .output(RequisitionListDataRequisitionListInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Returns: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(RmaDataRmaSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Returns: t.procedure
    .input(z.object({ rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(RmaDataRmaInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RmaDataRmaInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReturnsId: t.procedure
    .input(z.object({ id: z.string(), rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(RmaDataRmaInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReturnsId: t.procedure
    .input(z.object({ id: z.string(), rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdComments: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RmaDataCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReturnsIdComments: t.procedure
    .input(z.object({ id: z.string(), data: RmaDataCommentInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdLabels: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdTrackingNumbers: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RmaDataTrackSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReturnsIdTrackingNumbers: t.procedure
    .input(z.object({ id: z.int(), track: RmaDataTrackInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReturnsIdTrackingNumbersTrackId: t.procedure
    .input(z.object({ id: z.int(), trackId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadata: t.procedure
    .output(z.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataCustom: t.procedure
    .input(z.object({ dataObjectClassName: z.string().exactOptional() }))
    .output(z.array(FrameworkMetadataObjectInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataFormFormCode: t.procedure
    .input(z.object({ formCode: z.string() }))
    .output(z.array(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataAttributeCode: t.procedure
    .input(z.object({ attributeCode: z.string() }))
    .output(CustomerDataAttributeMetadataInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RewardMineUseReward: t.procedure.output(z.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SalesRules: t.procedure
    .input(z.object({ rule: SalesRuleDataRuleInterfaceSchema }))
    .output(SalesRuleDataRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesRulesSearch: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(SalesRuleDataRuleSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesRulesRuleId: t.procedure
    .input(z.object({ ruleId: z.int() }))
    .output(SalesRuleDataRuleInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesRulesRuleId: t.procedure
    .input(z.object({ ruleId: z.string(), rule: SalesRuleDataRuleInterfaceSchema }))
    .output(SalesRuleDataRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SalesRulesRuleId: t.procedure
    .input(z.object({ ruleId: z.int() }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Search: t.procedure
    .input(
      z.object({
        'searchCriteria[requestName]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(FrameworkSearchSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalog: t.procedure
    .input(z.object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }))
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalog: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(SharedCatalogDataSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SharedCatalogId: t.procedure
    .input(
      z.object({ id: z.string(), sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
    )
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdAssignCategories: t.procedure
    .input(z.object({ id: z.int(), categories: z.array(CatalogDataCategoryInterfaceSchema) }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdAssignProducts: t.procedure
    .input(z.object({ id: z.int(), products: z.array(CatalogDataProductInterfaceSchema) }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogIdCategories: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(z.int()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogIdProducts: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdUnassignCategories: t.procedure
    .input(z.object({ id: z.int(), categories: z.array(CatalogDataCategoryInterfaceSchema) }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdUnassignProducts: t.procedure
    .input(z.object({ id: z.int(), products: z.array(CatalogDataProductInterfaceSchema) }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogSharedCatalogId: t.procedure
    .input(z.object({ sharedCatalogId: z.int() }))
    .output(SharedCatalogDataSharedCatalogInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SharedCatalogSharedCatalogId: t.procedure
    .input(z.object({ sharedCatalogId: z.int() }))
    .output(z.boolean().meta({ description: 'true on success' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogSharedCatalogIdAssignCompanies: t.procedure
    .input(
      z.object({ sharedCatalogId: z.int(), companies: z.array(CompanyDataCompanyInterfaceSchema) }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogSharedCatalogIdCompanies: t.procedure
    .input(z.object({ sharedCatalogId: z.int() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogSharedCatalogIdUnassignCompanies: t.procedure
    .input(
      z.object({ sharedCatalogId: z.int(), companies: z.array(CompanyDataCompanyInterfaceSchema) }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Shipment: t.procedure
    .input(z.object({ entity: SalesDataShipmentInterfaceSchema }))
    .output(SalesDataShipmentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentTrack: t.procedure
    .input(z.object({ entity: SalesDataShipmentTrackInterfaceSchema }))
    .output(SalesDataShipmentTrackInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ShipmentTrackId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SalesDataShipmentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentIdComments: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SalesDataShipmentCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentIdComments: t.procedure
    .input(z.object({ id: z.string(), entity: SalesDataShipmentCommentInterfaceSchema }))
    .output(SalesDataShipmentCommentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentIdEmails: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentIdLabel: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.string().meta({ description: 'Shipment label.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Shipments: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(SalesDataShipmentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockItemsLowStock: t.procedure
    .input(
      z.object({
        scopeId: z.int(),
        qty: z.number(),
        currentPage: z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
      }),
    )
    .output(CatalogInventoryDataStockItemCollectionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockItemsProductSku: t.procedure
    .input(z.object({ productSku: z.string(), scopeId: z.int().exactOptional() }))
    .output(CatalogInventoryDataStockItemInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockStatusesProductSku: t.procedure
    .input(z.object({ productSku: z.string(), scopeId: z.int().exactOptional() }))
    .output(CatalogInventoryDataStockStatusInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreStoreConfigs: t.procedure
    .input(z.object({ storeCodes: z.array(z.string()).exactOptional() }))
    .output(z.array(StoreDataStoreConfigInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreStoreGroups: t.procedure.output(z.array(StoreDataGroupInterfaceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StoreStoreViews: t.procedure.output(z.array(StoreDataStoreInterfaceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StoreWebsites: t.procedure.output(z.array(StoreDataWebsiteInterfaceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TaxClasses: t.procedure
    .input(z.object({ taxClass: TaxDataTaxClassInterfaceSchema }))
    .output(z.string().meta({ description: 'id for the newly created Tax class' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxClassesSearch: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(TaxDataTaxClassSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxClassesClassId: t.procedure
    .input(z.object({ classId: z.string(), taxClass: TaxDataTaxClassInterfaceSchema }))
    .output(z.string().meta({ description: 'id for the newly created Tax class' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxClassesTaxClassId: t.procedure
    .input(z.object({ taxClassId: z.int() }))
    .output(TaxDataTaxClassInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxClassesTaxClassId: t.procedure
    .input(z.object({ taxClassId: z.int() }))
    .output(z.boolean().meta({ description: 'True if the tax class was deleted, false otherwise' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxRates: t.procedure
    .input(z.object({ taxRate: TaxDataTaxRateInterfaceSchema }))
    .output(TaxDataTaxRateInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRates: t.procedure
    .input(z.object({ taxRate: TaxDataTaxRateInterfaceSchema }))
    .output(TaxDataTaxRateInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRatesSearch: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(TaxDataTaxRateSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRatesRateId: t.procedure
    .input(z.object({ rateId: z.int() }))
    .output(TaxDataTaxRateInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxRatesRateId: t.procedure
    .input(z.object({ rateId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxRules: t.procedure
    .input(z.object({ rule: TaxDataTaxRuleInterfaceSchema }))
    .output(TaxDataTaxRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRules: t.procedure
    .input(z.object({ rule: TaxDataTaxRuleInterfaceSchema }))
    .output(TaxDataTaxRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRulesSearch: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(TaxDataTaxRuleSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRulesRuleId: t.procedure
    .input(z.object({ ruleId: z.int() }))
    .output(TaxDataTaxRuleInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxRulesRuleId: t.procedure
    .input(z.object({ ruleId: z.int() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Team: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(CompanyDataTeamSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamCompanyId: t.procedure
    .input(z.object({ companyId: z.int(), team: CompanyDataTeamInterfaceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamTeamId: t.procedure
    .input(z.object({ teamId: z.int() }))
    .output(CompanyDataTeamInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TeamTeamId: t.procedure
    .input(z.object({ teamId: z.string(), team: CompanyDataTeamInterfaceSchema }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TeamTeamId: t.procedure.input(z.object({ teamId: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1TemandoRmaRmaIdShipments: t.procedure
    .input(z.object({ rmaId: z.int(), returnShipmentIds: z.array(z.string()) }))
    .output(z.int().meta({ description: 'Number of successfully assigned shipment IDs.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Transactions: t.procedure
    .input(
      z.object({
        'searchCriteria[filterGroups][0][filters][0][field]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][value]': z.string().exactOptional(),
        'searchCriteria[filterGroups][0][filters][0][conditionType]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][field]': z.string().exactOptional(),
        'searchCriteria[sortOrders][0][direction]': z.string().exactOptional(),
        'searchCriteria[pageSize]': z.int().exactOptional(),
        'searchCriteria[currentPage]': z.int().exactOptional(),
      }),
    )
    .output(SalesDataTransactionSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SalesDataTransactionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorldpayGuestCartsCartIdPaymentInformation: t.procedure
    .input(
      z.object({
        cartId: z.string(),
        billingAddress: QuoteDataAddressInterfaceSchema.exactOptional(),
        email: z.string(),
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(z.int().meta({ description: 'Order ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
