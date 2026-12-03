import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ChangeOrderStatusApiModelSchema,
  ChangeStatusApiModelSchema,
  ClientCreateApiModelSchema,
  ClientDeleteApiModelSchema,
  ClientDetailsApiModelSchema,
  ClientUpdateApiModelSchema,
  CountryDetailsApiModelSchema,
  CurrencyDetailsApiModelSchema,
  EstimationChangeStatusApiModelSchema,
  EstimationCreateApiModelSchema,
  EstimationDeleteApiModelSchema,
  EstimationFullDetailsApiModelSchema,
  EstimationUpdateApiModelSchema,
  EstimationUriApiModelSchema,
  InvoiceCategoryApiModelSchema,
  InvoiceCategoryCreateApiModelSchema,
  InvoiceCategoryDeleteApiModelSchema,
  InvoiceCategoryUpdateApiModelSchema,
  InvoiceCreateApiModelSchema,
  InvoiceDeleteApiModelSchema,
  InvoiceFullDetailsApiModelSchema,
  InvoiceUpdateApiModelSchema,
  InvoiceUriApiModelSchema,
  ListResultEstimationDetailsApiModelSchema,
  ListResultInvoiceCategoryApiModelSchema,
  ListResultInvoiceDetailsApiModelSchema,
  ListResultOrderDetailsApiModelSchema,
  ListResultPaymentLinkSchema,
  ListResultProductDetailsApiModelSchema,
  OrderCreateApiModelSchema,
  OrderDeleteApiModelSchema,
  OrderFullDetailsApiModelSchema,
  PaymentGatewayDetailsApiModelSchema,
  PaymentLinkSchema,
  PaymentLinkUriApiModelSchema,
  ProductCreateApiModelSchema,
  ProductDeleteApiModelSchema,
  ProductFullDetailsApiModelSchema,
  ProductUpdateApiModelSchema,
  SendEstimationToClientApiModelSchema,
  SendInvoiceToAccountantApiModelSchema,
  SendInvoiceToClientApiModelSchema,
  TaxCreateApiModelSchema,
  TaxDeleteApiModelSchema,
  TaxDetailsApiModelSchema,
  TaxUpdateApiModelSchema,
  UILanguageDetailsApiModelSchema,
  WorkTypeCreateApiModelSchema,
  WorkTypeDeleteApiModelSchema,
  WorkTypeDetailsApiModelSchema,
  WorkTypeUpdateApiModelSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiClientAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientDetailsApiModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientCandelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ClientDeleteApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ClientDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientNew: t.procedure
    .input(Schema.toStandardSchemaV1(ClientCreateApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ClientUpdateApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEstimationAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.page': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'queryOptions.pageSize': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationChangestatus: t.procedure
    .input(Schema.toStandardSchemaV1(EstimationChangeStatusApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationConvert: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .output(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationDelete: t.procedure
    .input(Schema.toStandardSchemaV1(EstimationDeleteApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEstimationDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationNew: t.procedure
    .input(Schema.toStandardSchemaV1(EstimationCreateApiModelSchema))
    .output(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationSendtoclient: t.procedure
    .input(Schema.toStandardSchemaV1(SendEstimationToClientApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEstimationStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(Schema.Literals(['Draft', 'Accepted', 'Rejected'])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(EstimationUpdateApiModelSchema))
    .output(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEstimationUri: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(EstimationUriApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGeneralCountries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CountryDetailsApiModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGeneralCurrencies: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CurrencyDetailsApiModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGeneralDateformats: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGeneralUilanguages: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UILanguageDetailsApiModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoiceAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.page': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'queryOptions.pageSize': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoiceAllcategories: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceChangestatus: t.procedure
    .input(Schema.toStandardSchemaV1(ChangeStatusApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceDelete: t.procedure
    .input(Schema.toStandardSchemaV1(InvoiceDeleteApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceDeletecategory: t.procedure
    .input(Schema.toStandardSchemaV1(InvoiceCategoryDeleteApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoiceDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceNew: t.procedure
    .input(Schema.toStandardSchemaV1(InvoiceCreateApiModelSchema))
    .output(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceNewcategory: t.procedure
    .input(Schema.toStandardSchemaV1(InvoiceCategoryCreateApiModelSchema))
    .output(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicePdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          signedVersion: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceSendtoaccountant: t.procedure
    .input(Schema.toStandardSchemaV1(SendInvoiceToAccountantApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceSendtoclient: t.procedure
    .input(Schema.toStandardSchemaV1(SendInvoiceToClientApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoiceStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(InvoiceUpdateApiModelSchema))
    .output(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceUpdatecategory: t.procedure
    .input(Schema.toStandardSchemaV1(InvoiceCategoryUpdateApiModelSchema))
    .output(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoiceUri: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrderAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.page': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'queryOptions.pageSize': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResultOrderDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrderChangeshippingdetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.Number.check(Schema.isInt32()),
          Address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client street and number' }),
          ),
          CountryId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'Client country id' }),
          ),
          Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'Client name' })),
          PhoneNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client phone number' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrderChangestatus: t.procedure
    .input(Schema.toStandardSchemaV1(ChangeOrderStatusApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrderDelete: t.procedure
    .input(Schema.toStandardSchemaV1(OrderDeleteApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrderDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(OrderFullDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrderNew: t.procedure
    .input(Schema.toStandardSchemaV1(OrderCreateApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentSupported: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentGatewayDetailsApiModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentlinkAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.page': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'queryOptions.pageSize': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResultPaymentLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentlinkDelete: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentLinkSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentlinkNew: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentLinkSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentlinkUri: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(PaymentLinkUriApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProductAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.page': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'queryOptions.pageSize': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResultProductDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProductDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ProductDeleteApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProductDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ProductFullDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProductNew: t.procedure
    .input(Schema.toStandardSchemaV1(ProductCreateApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProductUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ProductUpdateApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaxAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TaxDetailsApiModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaxDelete: t.procedure
    .input(Schema.toStandardSchemaV1(TaxDeleteApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaxNew: t.procedure
    .input(Schema.toStandardSchemaV1(TaxCreateApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaxUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(TaxUpdateApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorktypeAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorktypeDelete: t.procedure
    .input(Schema.toStandardSchemaV1(WorkTypeDeleteApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorktypeDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workTypeId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkTypeDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorktypeNew: t.procedure
    .input(Schema.toStandardSchemaV1(WorkTypeCreateApiModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorktypeSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.query': Schema.optionalKey(Schema.String),
          'queryOptions.orderBy': Schema.optionalKey(Schema.String),
          'queryOptions.order': Schema.optionalKey(Schema.Literals(['None', 'Asc', 'Desc'])),
          'queryOptions.page': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'queryOptions.pageSize': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorktypeUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkTypeUpdateApiModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
