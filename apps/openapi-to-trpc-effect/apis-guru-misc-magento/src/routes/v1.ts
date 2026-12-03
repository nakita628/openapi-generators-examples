import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ addressId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AmazonBillingAddressAmazonOrderReferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amazonOrderReferenceId: Schema.String,
          addressConsentToken: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AmazonShippingAddressAmazonOrderReferenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amazonOrderReferenceId: Schema.String,
          addressConsentToken: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AmazonOrderRef: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AnalyticsLink: t.procedure
    .output(Schema.toStandardSchemaV1(AnalyticsDataLinkInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomer: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerDataAttributeMetadataInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAttributeAttributeCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerCustom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataInterfaceName: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerDataAttributeMetadataInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerFormFormCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ formCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerDataAttributeMetadataInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddress: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerDataAttributeMetadataInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressAttributeAttributeCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressCustom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataInterfaceName: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerDataAttributeMetadataInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressFormFormCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ formCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerDataAttributeMetadataInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidDetailedStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bulkUuid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidOperationStatusStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bulkUuid: Schema.String, status: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bulkUuid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleProductsOptionsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ option: BundleDataOptionInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsOptionsTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(BundleDataOptionTypeInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BundleProductsOptionsOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ optionId: Schema.String, option: BundleDataOptionInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsProductSkuChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productSku: Schema.String,
          optionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BundleDataLinkInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BundleProductsSkuLinksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          id: Schema.String,
          linkedProduct: BundleDataLinkInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleProductsSkuLinksOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          optionId: Schema.Number.check(Schema.isInt()),
          linkedProduct: BundleDataLinkInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsSkuOptionsAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BundleDataOptionInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsSkuOptionsOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, optionId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BundleDataOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleProductsSkuOptionsOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, optionId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          optionId: Schema.Number.check(Schema.isInt()),
          childSku: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Carts: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Cart ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, giftCardCode: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsGuestCartsCartIdGiftCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, giftCardCode: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsLicence: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CheckoutAgreementsDataAgreementInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMine: t.procedure
    .output(Schema.toStandardSchemaV1(QuoteDataCartInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMine: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quote: QuoteDataCartInterfaceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMine: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineBalanceApply: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineBalanceUnapply: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineBillingAddress: t.procedure
    .output(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineBillingAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineCheckGiftCardGiftCardCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ giftCardCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Number))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineCheckoutFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceSelection: Schema.Array(FrameworkAttributeInterfaceSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineCollectTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additionalData: Schema.optionalKey(QuoteDataTotalsAdditionalDataInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
          shippingCarrierCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The carrier code.' }),
          ),
          shippingMethodCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The shipping method code.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineCollectionPointSearchRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ countryId: Schema.String, postcode: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineCollectionPointSearchRequest: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineCollectionPointSearchResult: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineCollectionPointSelect: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineCoupons: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'The coupon code data.' })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineCoupons: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineCouponsCouponCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ couponCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineDeliveryOption: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ selectedOption: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineEstimateShippingMethods: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: QuoteDataAddressInterfaceSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineEstimateShippingMethodsByAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addressId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The estimate address id',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineGiftMessage: t.procedure
    .output(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineGiftMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineGiftMessageItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineGiftMessageItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.Number.check(Schema.isInt()),
          giftMessage: GiftMessageDataMessageInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineGiftCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineGiftCardsGiftCardCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ giftCardCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataCartItemInterfaceSchema).annotate({ description: 'Array of items.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartItem: QuoteDataCartItemInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ itemId: Schema.String, cartItem: QuoteDataCartItemInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentMethod: Schema.optionalKey(QuoteDataPaymentInterfaceSchema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMinePaymentInformation: t.procedure
    .output(Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMinePaymentInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMinePaymentMethods: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataPaymentMethodInterfaceSchema).annotate({
          description: 'Array of payment methods.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineSelectedPaymentMethod: t.procedure
    .output(Schema.toStandardSchemaV1(QuoteDataPaymentInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineSelectedPaymentMethod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ method: QuoteDataPaymentInterfaceSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'redirect url or error message.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineSetPaymentInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineShippingInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineShippingMethods: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineTotals: t.procedure
    .output(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineTotalsInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataCartSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataCartInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          customerId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The customer ID.',
          }),
          storeId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdBillingAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdBillingAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdCoupons: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'The coupon code data.' })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdCoupons: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdCouponsCouponCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()), couponCode: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdEstimateShippingMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, address: QuoteDataAddressInterfaceSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdEstimateShippingMethodsByAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          addressId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The estimate address id',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdGiftMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdGiftMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          giftMessage: GiftMessageDataMessageInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdGiftMessageItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdGiftMessageItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
          giftMessage: GiftMessageDataMessageInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdGiftCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()), giftCardCode: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataCartItemInterfaceSchema).annotate({ description: 'Array of items.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          itemId: Schema.String,
          cartItem: QuoteDataCartItemInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          itemId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          paymentMethod: Schema.optionalKey(QuoteDataPaymentInterfaceSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdPaymentMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataPaymentMethodInterfaceSchema).annotate({
          description: 'Array of payment methods.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdSelectedPaymentMethod: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataPaymentInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdSelectedPaymentMethod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          method: QuoteDataPaymentInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'redirect url or error message.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdShippingInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          addressInformation: CheckoutDataShippingInformationInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdShippingMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdTotalsInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsQuoteIdGiftCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(GiftCardAccountDataGiftCardAccountInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsQuoteIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.String, cartItem: QuoteDataCartItemInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Categories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rootCategoryId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          depth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataCategoryTreeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Categories: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ category: CatalogDataCategoryInterfaceSchema })),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataCategoryInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataCategoryAttributeSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributesAttributeCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(CatalogDataCategoryAttributeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributesAttributeCodeOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EavDataAttributeOptionInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataCategorySearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.Number.check(Schema.isInt()),
          storeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataCategoryInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CategoriesCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ categoryId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({ description: 'Will returned True if deleted' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesCategoryIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.Number.check(Schema.isInt()),
          afterId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parentId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesCategoryIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ categoryId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataCategoryProductLinkInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesCategoryIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String,
          productLink: CatalogDataCategoryProductLinkInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({ description: 'will returned True if assigned' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CategoriesCategoryIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String,
          productLink: CatalogDataCategoryProductLinkInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({ description: 'will returned True if assigned' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CategoriesCategoryIdProductsSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ categoryId: Schema.String, sku: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({
          description: 'will returned True if products successfully deleted',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, category: CatalogDataCategoryInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataCategoryInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CmsBlock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ block: CmsDataBlockInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(CmsDataBlockInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsBlockSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CmsDataBlockSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsBlockBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ blockId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CmsDataBlockInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CmsBlockBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ blockId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CmsBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, block: CmsDataBlockInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CmsDataBlockInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CmsPage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ page: CmsDataPageInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(CmsDataPageInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsPageSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CmsDataPageSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CmsPageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, page: CmsDataPageInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CmsDataPageInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsPagePageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pageId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CmsDataPageInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CmsPagePageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pageId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Company: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyDataCompanySearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Company: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ company: CompanyDataCompanyInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(CompanyDataCompanyInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyAssignRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roles: Schema.Array(CompanyDataRoleInterfaceSchema),
          userId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyDataRoleSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyRole: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ role: CompanyDataRoleInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(CompanyDataRoleInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, role: CompanyDataRoleInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyDataRoleInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRoleRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CompanyDataRoleInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CompanyRoleRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRoleRoleIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerDataCustomerInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CompanyDataCompanyInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, company: CompanyDataCompanyInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyDataCompanyInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CompanyCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsCompanyCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyCreditDataHistorySearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCreditsHistoryHistoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          historyId: Schema.Number.check(Schema.isInt()),
          comment: Schema.optionalKey(Schema.String.annotate({ description: '[optional]' })),
          purchaseOrder: Schema.optionalKey(Schema.String.annotate({ description: '[optional]' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsCreditId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditId: Schema.Number.check(Schema.isInt()),
          reload: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyCreditsCreditIdDecreaseBalance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditId: Schema.Number.check(Schema.isInt()),
          comment: Schema.optionalKey(Schema.String.annotate({ description: '[optional]' })),
          currency: Schema.String,
          operationType: Schema.Number.check(Schema.isInt()),
          options: Schema.optionalKey(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
          value: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyCreditsCreditIdIncreaseBalance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditId: Schema.Number.check(Schema.isInt()),
          comment: Schema.optionalKey(Schema.String.annotate({ description: '[optional]' })),
          currency: Schema.String,
          operationType: Schema.Number.check(Schema.isInt()),
          options: Schema.optionalKey(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
          value: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCreditsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          creditLimit: CompanyCreditDataCreditLimitInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyCreditDataCreditLimitInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurableProductsVariation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          options: Schema.Array(ConfigurableProductDataOptionInterfaceSchema),
          product: CatalogDataProductInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigurableProductsSkuChild: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, childSku: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuChildren: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurableProductsSkuChildrenChildSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, childSku: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigurableProductsSkuOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, option: ConfigurableProductDataOptionInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuOptionsAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ConfigurableProductDataOptionInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigurableProductDataOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          id: Schema.String,
          option: ConfigurableProductDataOptionInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Coupons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ coupon: SalesRuleDataCouponInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(SalesRuleDataCouponInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsDeleteByCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          codes: Schema.Array(Schema.String),
          ignoreInvalidCoupons: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesRuleDataCouponMassDeleteResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsDeleteByIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(Schema.Number.check(Schema.isInt())),
          ignoreInvalidCoupons: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesRuleDataCouponMassDeleteResultInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CouponsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesRuleDataCouponSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CouponsCouponId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ couponId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(SalesRuleDataCouponInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CouponsCouponId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponId: Schema.String, coupon: SalesRuleDataCouponInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesRuleDataCouponInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CouponsCouponId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ couponId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Creditmemo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataCreditmemoInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(SalesDataCreditmemoInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditmemo: SalesDataCreditmemoInterfaceSchema,
          offlineRequested: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDataCreditmemoInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SalesDataCreditmemoInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemoIdComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SalesDataCreditmemoCommentSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, entity: SalesDataCreditmemoCommentInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDataCreditmemoCommentInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoIdEmails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Creditmemos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDataCreditmemoSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerGroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group: CustomerDataGroupInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ storeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomerGroupsDefaultId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsDefaultStoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataGroupSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomerGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, group: CustomerDataGroupInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataGroupInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomerGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsIdPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Customers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer: CustomerDataCustomerInterfaceSchema,
          password: Schema.optionalKey(Schema.String),
          redirectUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ addressId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersConfirm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          redirectUrl: Schema.optionalKey(Schema.String),
          websiteId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersIsEmailAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerEmail: Schema.String,
          websiteId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'If not set, will use the current websiteId',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersMe: t.procedure
    .output(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer: CustomerDataCustomerInterfaceSchema,
          passwordHash: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersMeActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ confirmationKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersMeBillingAddress: t.procedure
    .output(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersMePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ currentPassword: Schema.String, newPassword: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersMeShippingAddress: t.procedure
    .output(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          template: Schema.String,
          websiteId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description: 'If empty value given then the customer will be matched by the RP token.',
          }),
          newPassword: Schema.String,
          resetToken: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataCustomerSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ customer: CustomerDataCustomerInterfaceSchema })),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataValidationResultsInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          customer: CustomerDataCustomerInterfaceSchema,
          passwordHash: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdBillingAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerIdCarts: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdConfirm: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.Number.check(Schema.isInt()),
          resetPasswordLinkToken: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({ description: 'True if the token is valid' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdPermissionsReadonly: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdShippingAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataAddressInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersEmailActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String, confirmationKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerDataCustomerInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCountries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DirectoryDataCountryInformationInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCountriesCountryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ countryId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DirectoryDataCountryInformationInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCurrency: t.procedure
    .output(Schema.toStandardSchemaV1(DirectoryDataCurrencyInformationInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EavAttributeSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSet: EavDataAttributeSetInterfaceSchema,
          entityTypeCode: Schema.String,
          skeletonId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EavAttributeSetsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeSetSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EavAttributeSetsAttributeSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeSetId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EavAttributeSetsAttributeSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSetId: Schema.String,
          attributeSet: EavDataAttributeSetInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EavAttributeSetsAttributeSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeSetId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GiftWrappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftWrappingDataWrappingSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GiftWrappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: GiftWrappingDataWrappingInterfaceSchema,
          storeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftWrappingDataWrappingInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GiftWrappingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          storeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftWrappingDataWrappingInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GiftWrappingsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GiftWrappingsWrappingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wrappingId: Schema.String,
          data: GiftWrappingDataWrappingInterfaceSchema,
          storeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftWrappingDataWrappingInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GiftregistryMineEstimateShippingMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The estimate registry id',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCarts: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Cart ID.' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(Schema.toStandardSchemaV1(QuoteDataCartInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          customerId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The customer ID.',
          }),
          storeId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdBillingAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdBillingAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdCheckoutFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          serviceSelection: Schema.Array(FrameworkAttributeInterfaceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCollectTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          additionalData: Schema.optionalKey(QuoteDataTotalsAdditionalDataInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
          shippingCarrierCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The carrier code.' }),
          ),
          shippingMethodCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The shipping method code.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCollectionPointSearchRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, countryId: Schema.String, postcode: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdCollectionPointSearchRequest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdCollectionPointSearchResult: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdCollectionPointSelect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, entityId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdCoupons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'The coupon code data.' })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdCoupons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCouponsCouponCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, couponCode: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdDeliveryOption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, selectedOption: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdEstimateShippingMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, address: QuoteDataAddressInterfaceSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdGiftMessage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdGiftMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          giftMessage: GiftMessageDataMessageInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdGiftMessageItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, itemId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftMessageDataMessageInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdGiftMessageItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          itemId: Schema.Number.check(Schema.isInt()),
          giftMessage: GiftMessageDataMessageInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataCartItemInterfaceSchema).annotate({ description: 'Array of items.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, cartItem: QuoteDataCartItemInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          itemId: Schema.String,
          cartItem: QuoteDataCartItemInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataCartItemInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, itemId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          paymentMethod: Schema.optionalKey(QuoteDataPaymentInterfaceSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdPaymentInformation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdPaymentInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          email: Schema.String,
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdPaymentMethods: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataPaymentMethodInterfaceSchema).annotate({
          description: 'Array of payment methods.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdSelectedPaymentMethod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(Schema.toStandardSchemaV1(QuoteDataPaymentInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdSelectedPaymentMethod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, method: QuoteDataPaymentInterfaceSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Payment method ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdSetPaymentInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          email: Schema.String,
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdShippingInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          addressInformation: CheckoutDataShippingInformationInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdShippingMethods: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdTotals: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.String })))
    .output(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdTotalsInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestGiftregistryCartIdEstimateShippingMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          registryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The estimate registry id',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1HierarchyMoveId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          newParentId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HierarchyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CompanyDataHierarchyInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationAdminToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ password: Schema.String, username: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Token created' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationCustomerToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ password: Schema.String, username: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Token created' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoiceInvoiceIdRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.Number.check(Schema.isInt()),
          appendComment: Schema.optionalKey(Schema.Boolean),
          arguments: Schema.optionalKey(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
          comment: Schema.optionalKey(SalesDataCreditmemoCommentCreationInterfaceSchema),
          isOnline: Schema.optionalKey(Schema.Boolean),
          items: Schema.optionalKey(Schema.Array(SalesDataCreditmemoItemCreationInterfaceSchema)),
          notify: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDataInvoiceSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invoices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataInvoiceInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(SalesDataInvoiceInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataInvoiceCommentInterfaceSchema })),
    )
    .output(Schema.toStandardSchemaV1(SalesDataInvoiceCommentInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SalesDataInvoiceInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdCapture: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesIdComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SalesDataInvoiceCommentSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdEmails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdVoid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Modules: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableCartsCartIdBillingAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataAddressInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdBillingAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          address: QuoteDataAddressInterfaceSchema,
          useForShipping: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Address ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NegotiableCartsCartIdCoupons: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableCartsCartIdCouponsCouponCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()), couponCode: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdEstimateShippingMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.String, address: QuoteDataAddressInterfaceSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          addressId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The estimate address id',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(QuoteDataShippingMethodInterfaceSchema).annotate({
          description: 'An array of shipping methods.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdGiftCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NegotiableCartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()), giftCardCode: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableCartsCartIdPaymentInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdPaymentInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdSetPaymentInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdShippingInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.Number.check(Schema.isInt()),
          addressInformation: CheckoutDataShippingInformationInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckoutDataPaymentDetailsInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableCartsCartIdTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cartId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(QuoteDataTotalsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableQuoteAttachmentContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attachmentIds: Schema.Array(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.Number.check(Schema.isInt()), reason: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuotePricesUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteIds: Schema.Array(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(
            Schema.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema),
          ),
          quoteId: Schema.Number.check(Schema.isInt()),
          quoteName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteSubmitToCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(
            Schema.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema),
          ),
          quoteId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableQuoteQuoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.String, quote: QuoteDataCartInterfaceSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableQuoteQuoteIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(NegotiableQuoteDataCommentInterfaceSchema).annotate({
          description: 'An array of quote comments.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableQuoteQuoteIdShippingMethod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.Number.check(Schema.isInt()),
          shippingMethod: Schema.String.annotate({ description: 'The shipping method code.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.Number.check(Schema.isInt()),
          appendComment: Schema.optionalKey(Schema.Boolean),
          arguments: Schema.optionalKey(SalesDataInvoiceCreationArgumentsInterfaceSchema),
          capture: Schema.optionalKey(Schema.Boolean),
          comment: Schema.optionalKey(SalesDataInvoiceCommentCreationInterfaceSchema),
          items: Schema.optionalKey(Schema.Array(SalesDataInvoiceItemCreationInterfaceSchema)),
          notify: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.Number.check(Schema.isInt()),
          appendComment: Schema.optionalKey(Schema.Boolean),
          arguments: Schema.optionalKey(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
          comment: Schema.optionalKey(SalesDataCreditmemoCommentCreationInterfaceSchema),
          items: Schema.optionalKey(Schema.Array(SalesDataCreditmemoItemCreationInterfaceSchema)),
          notify: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdShip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.Number.check(Schema.isInt()),
          appendComment: Schema.optionalKey(Schema.Boolean),
          arguments: Schema.optionalKey(SalesDataShipmentCreationArgumentsInterfaceSchema),
          comment: Schema.optionalKey(SalesDataShipmentCommentCreationInterfaceSchema),
          items: Schema.optionalKey(Schema.Array(SalesDataShipmentItemCreationInterfaceSchema)),
          notify: Schema.optionalKey(Schema.Boolean),
          packages: Schema.optionalKey(
            Schema.Array(SalesDataShipmentPackageCreationInterfaceSchema),
          ),
          tracks: Schema.optionalKey(Schema.Array(SalesDataShipmentTrackCreationInterfaceSchema)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of created Shipment.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Orders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDataOrderSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Orders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataOrderInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(SalesDataOrderInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersCreate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataOrderInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(SalesDataOrderInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDataOrderItemSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersItemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SalesDataOrderItemInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SalesDataOrderInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersIdComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SalesDataOrderStatusHistorySearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          statusHistory: SalesDataOrderStatusHistoryInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdEmails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdHold: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersIdStatuses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Order status.' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdUnhold: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersParentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ parent_id: Schema.String, entity: SalesDataOrderAddressInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDataOrderAddressInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Products: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Products: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product: CatalogDataProductInterfaceSchema,
          saveOptions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsRenderInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          storeId: Schema.Number.check(Schema.isInt()),
          currencyCode: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductRenderSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSet: EavDataAttributeSetInterfaceSchema,
          skeletonId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSetsAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeCode: Schema.String,
          attributeGroupId: Schema.Number.check(Schema.isInt()),
          attributeSetId: Schema.Number.check(Schema.isInt()),
          sortOrder: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSetsGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ group: EavDataAttributeGroupInterfaceSchema })),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeGroupInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsGroupsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeGroupSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsSetsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeSetSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeSetId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSetId: Schema.String,
          attributeSet: EavDataAttributeSetInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeSetInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeSetId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsAttributeSetIdAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attributeSetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductAttributeInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeSetId: Schema.String, attributeCode: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributeSetsAttributeSetIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeSetId: Schema.String,
          group: EavDataAttributeGroupInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EavDataAttributeGroupInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductAttributeSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute: CatalogDataProductAttributeInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductAttributeInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductAttributeTypeInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesAttributeCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(CatalogDataProductAttributeInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributesAttributeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeCode: Schema.String,
          attribute: CatalogDataProductAttributeInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductAttributeInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributesAttributeCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesAttributeCodeOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EavDataAttributeOptionInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributesAttributeCodeOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeCode: Schema.String,
          option: EavDataAttributeOptionInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributesAttributeCodeOptionsOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeCode: Schema.String, optionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsBasePrices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataBasePriceInterfaceSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsBasePricesInformation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataBasePriceInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataCostInterfaceSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCostDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({ description: 'Will return True if deleted.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCostInformation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataCostInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsDownloadableLinksSamplesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsDownloadableLinksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsLinksTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductLinkTypeInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsLinksTypeAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductLinkAttributeInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsMediaTypesAttributeSetName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attributeSetName: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(CatalogDataProductAttributeInterfaceSchema).annotate({
          description: 'list of media attributes',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ option: CatalogDataProductCustomOptionInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductCustomOptionInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsOptionsTypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductCustomOptionTypeInterfaceSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsOptionsOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionId: Schema.String,
          option: CatalogDataProductCustomOptionInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductCustomOptionInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataSpecialPriceInterfaceSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPriceDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataSpecialPriceInterfaceSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPriceInformation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataSpecialPriceInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsTierPrices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataTierPriceInterfaceSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPrices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataTierPriceInterfaceSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPricesDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ prices: Schema.Array(CatalogDataTierPriceInterfaceSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataPriceUpdateResultInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPricesInformation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataTierPriceInterfaceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductTypeInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsProductSkuStockItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productSku: Schema.String,
          itemId: Schema.String,
          stockItem: CatalogInventoryDataStockItemInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          editMode: Schema.optionalKey(Schema.Boolean),
          storeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          forceReload: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          product: CatalogDataProductInterfaceSchema,
          saveOptions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSku: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({ description: 'Will returned True if deleted' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuDownloadableLinks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadableDataLinkInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuDownloadableLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
          link: DownloadableDataLinkInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuDownloadableLinksSamples: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadableDataSampleInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuDownloadableLinksSamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
          sample: DownloadableDataSampleInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuDownloadableLinksSamplesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          id: Schema.String,
          isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
          sample: DownloadableDataSampleInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuDownloadableLinksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          id: Schema.String,
          isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
          link: DownloadableDataLinkInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuGroupPricesCustomerGroupIdTiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, customerGroupId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductTierPriceInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, customerGroupId: Schema.String, qty: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          customerGroupId: Schema.String,
          price: Schema.Number,
          qty: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, entity: CatalogDataProductLinkInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          items: Schema.Array(CatalogDataProductLinkInterfaceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuLinksType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String, type: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductLinkInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuLinksTypeLinkedProductSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, type: Schema.String, linkedProductSku: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuMedia: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'gallery entry ID' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuMediaEntryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, entryId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuMediaEntryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          entryId: Schema.String,
          entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuMediaEntryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, entryId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogDataProductCustomOptionInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuOptionsOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, optionId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogDataProductCustomOptionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuOptionsOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, optionId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuWebsites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({
          description: 'will returned True if website successfully assigned to product',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuWebsites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sku: Schema.String,
          productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({
          description: 'will returned True if website successfully assigned to product',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuWebsitesWebsiteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, websiteId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({
          description: 'will returned True if website successfully unassigned from product',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RequisitionLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequisitionListDataRequisitionListInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Returns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RmaDataRmaSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Returns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rmaDataObject: RmaDataRmaInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(RmaDataRmaInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RmaDataRmaInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReturnsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, rmaDataObject: RmaDataRmaInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RmaDataRmaInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReturnsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, rmaDataObject: RmaDataRmaInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RmaDataCommentSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReturnsIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, data: RmaDataCommentInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdTrackingNumbers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RmaDataTrackSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReturnsIdTrackingNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          track: RmaDataTrackInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReturnsIdTrackingNumbersTrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          trackId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadata: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerDataAttributeMetadataInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataCustom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataObjectClassName: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FrameworkMetadataObjectInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataFormFormCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ formCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerDataAttributeMetadataInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataAttributeCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attributeCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomerDataAttributeMetadataInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RewardMineUseReward: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SalesRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule: SalesRuleDataRuleInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(SalesRuleDataRuleInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesRulesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesRuleDataRuleSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(SalesRuleDataRuleInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ruleId: Schema.String, rule: SalesRuleDataRuleInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesRuleDataRuleInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SalesRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Search: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[requestName]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FrameworkSearchSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedCatalogDataSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SharedCatalogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdAssignCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          categories: Schema.Array(CatalogDataCategoryInterfaceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdAssignProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          products: Schema.Array(CatalogDataProductInterfaceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogIdCategories: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogIdProducts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdUnassignCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          categories: Schema.Array(CatalogDataCategoryInterfaceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdUnassignProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          products: Schema.Array(CatalogDataProductInterfaceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogSharedCatalogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharedCatalogId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedCatalogDataSharedCatalogInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SharedCatalogSharedCatalogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharedCatalogId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean.annotate({ description: 'true on success' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogSharedCatalogIdAssignCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedCatalogId: Schema.Number.check(Schema.isInt()),
          companies: Schema.Array(CompanyDataCompanyInterfaceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogSharedCatalogIdCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharedCatalogId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogSharedCatalogIdUnassignCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedCatalogId: Schema.Number.check(Schema.isInt()),
          companies: Schema.Array(CompanyDataCompanyInterfaceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Shipment: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataShipmentInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(SalesDataShipmentInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataShipmentTrackInterfaceSchema })),
    )
    .output(Schema.toStandardSchemaV1(SalesDataShipmentTrackInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ShipmentTrackId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SalesDataShipmentInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentIdComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SalesDataShipmentCommentSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, entity: SalesDataShipmentCommentInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDataShipmentCommentInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentIdEmails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentIdLabel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Shipment label.' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Shipments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDataShipmentSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockItemsLowStock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scopeId: Schema.Number.check(Schema.isInt()),
          qty: Schema.Number,
          currentPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogInventoryDataStockItemCollectionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockItemsProductSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productSku: Schema.String,
          scopeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogInventoryDataStockItemInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockStatusesProductSku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productSku: Schema.String,
          scopeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogInventoryDataStockStatusInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreStoreConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ storeCodes: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(StoreDataStoreConfigInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreStoreGroups: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(StoreDataGroupInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreStoreViews: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(StoreDataStoreInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreWebsites: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(StoreDataWebsiteInterfaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxClasses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxClass: TaxDataTaxClassInterfaceSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'id for the newly created Tax class' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxClassesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxDataTaxClassSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxClassesClassId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ classId: Schema.String, taxClass: TaxDataTaxClassInterfaceSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'id for the newly created Tax class' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxClassesTaxClassId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ taxClassId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TaxDataTaxClassInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxClassesTaxClassId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ taxClassId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({
          description: 'True if the tax class was deleted, false otherwise',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxRates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxRate: TaxDataTaxRateInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(TaxDataTaxRateInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxRate: TaxDataTaxRateInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(TaxDataTaxRateInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRatesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxDataTaxRateSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRatesRateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rateId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TaxDataTaxRateInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxRatesRateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ rateId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule: TaxDataTaxRuleInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(TaxDataTaxRuleInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule: TaxDataTaxRuleInterfaceSchema })))
    .output(Schema.toStandardSchemaV1(TaxDataTaxRuleInterfaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRulesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxDataTaxRuleSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TaxDataTaxRuleInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Team: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyDataTeamSearchResultsInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.Number.check(Schema.isInt()),
          team: CompanyDataTeamInterfaceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(CompanyDataTeamInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TeamTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, team: CompanyDataTeamInterfaceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TeamTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TemandoRmaRmaIdShipments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rmaId: Schema.Number.check(Schema.isInt()),
          returnShipmentIds: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of successfully assigned shipment IDs.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Transactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'searchCriteria[filterGroups][0][filters][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][value]': Schema.optionalKey(Schema.String),
          'searchCriteria[filterGroups][0][filters][0][conditionType]': Schema.optionalKey(
            Schema.String,
          ),
          'searchCriteria[sortOrders][0][field]': Schema.optionalKey(Schema.String),
          'searchCriteria[sortOrders][0][direction]': Schema.optionalKey(Schema.String),
          'searchCriteria[pageSize]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'searchCriteria[currentPage]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesDataTransactionSearchResultInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SalesDataTransactionInterfaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorldpayGuestCartsCartIdPaymentInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cartId: Schema.String,
          billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
          email: Schema.String,
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
