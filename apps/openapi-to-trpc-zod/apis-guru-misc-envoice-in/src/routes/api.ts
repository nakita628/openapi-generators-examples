import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getApiClientAll: t.procedure.output(z.array(ClientDetailsApiModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiClientCandelete: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientDelete: t.procedure
    .input(ClientDeleteApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientDetails: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ClientDetailsApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientNew: t.procedure
    .input(ClientCreateApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientUpdate: t.procedure.input(ClientUpdateApiModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiEstimationAll: t.procedure
    .input(
      z.object({
        'queryOptions.page': z.int32().exactOptional(),
        'queryOptions.pageSize': z.int32().exactOptional(),
      }),
    )
    .output(ListResultEstimationDetailsApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationChangestatus: t.procedure
    .input(EstimationChangeStatusApiModelSchema)
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationConvert: t.procedure
    .input(z.int32())
    .output(InvoiceFullDetailsApiModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationDelete: t.procedure
    .input(EstimationDeleteApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEstimationDetails: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(EstimationFullDetailsApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationNew: t.procedure
    .input(EstimationCreateApiModelSchema)
    .output(EstimationFullDetailsApiModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationSendtoclient: t.procedure
    .input(SendEstimationToClientApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEstimationStatus: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(z.enum(['Draft', 'Accepted', 'Rejected']))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEstimationUpdate: t.procedure
    .input(EstimationUpdateApiModelSchema)
    .output(EstimationFullDetailsApiModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEstimationUri: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(EstimationUriApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGeneralCountries: t.procedure.output(z.array(CountryDetailsApiModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGeneralCurrencies: t.procedure.output(z.array(CurrencyDetailsApiModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGeneralDateformats: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiGeneralUilanguages: t.procedure
    .output(z.array(UILanguageDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoiceAll: t.procedure
    .input(
      z.object({
        'queryOptions.page': z.int32().exactOptional(),
        'queryOptions.pageSize': z.int32().exactOptional(),
      }),
    )
    .output(ListResultInvoiceDetailsApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoiceAllcategories: t.procedure
    .input(z.object({ query: z.string().exactOptional() }))
    .output(ListResultInvoiceCategoryApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceChangestatus: t.procedure
    .input(ChangeStatusApiModelSchema)
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceDelete: t.procedure
    .input(InvoiceDeleteApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceDeletecategory: t.procedure
    .input(InvoiceCategoryDeleteApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoiceDetails: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(InvoiceFullDetailsApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceNew: t.procedure
    .input(InvoiceCreateApiModelSchema)
    .output(InvoiceFullDetailsApiModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceNewcategory: t.procedure
    .input(InvoiceCategoryCreateApiModelSchema)
    .output(InvoiceCategoryApiModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicePdf: t.procedure
    .input(z.object({ id: z.int32(), signedVersion: z.boolean().exactOptional() }))
    .output(InvoiceUriApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceSendtoaccountant: t.procedure
    .input(SendInvoiceToAccountantApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceSendtoclient: t.procedure
    .input(SendInvoiceToClientApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoiceStatus: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceUpdate: t.procedure
    .input(InvoiceUpdateApiModelSchema)
    .output(InvoiceFullDetailsApiModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoiceUpdatecategory: t.procedure
    .input(InvoiceCategoryUpdateApiModelSchema)
    .output(InvoiceCategoryApiModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoiceUri: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(InvoiceUriApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrderAll: t.procedure
    .input(
      z.object({
        'queryOptions.page': z.int32().exactOptional(),
        'queryOptions.pageSize': z.int32().exactOptional(),
      }),
    )
    .output(ListResultOrderDetailsApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrderChangeshippingdetails: t.procedure
    .input(
      z.object({
        orderId: z.int32(),
        Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
        CountryId: z.int32().meta({ description: 'Client country id' }).exactOptional(),
        Email: z.string().meta({ description: 'Client email' }).exactOptional(),
        Name: z.string().meta({ description: 'Client name' }).exactOptional(),
        PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrderChangestatus: t.procedure.input(ChangeOrderStatusApiModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiOrderDelete: t.procedure
    .input(OrderDeleteApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrderDetails: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(OrderFullDetailsApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrderNew: t.procedure
    .input(OrderCreateApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentSupported: t.procedure
    .output(z.array(PaymentGatewayDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentlinkAll: t.procedure
    .input(
      z.object({
        'queryOptions.page': z.int32().exactOptional(),
        'queryOptions.pageSize': z.int32().exactOptional(),
      }),
    )
    .output(ListResultPaymentLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentlinkDelete: t.procedure
    .input(PaymentLinkSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentlinkNew: t.procedure
    .input(PaymentLinkSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentlinkUri: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(PaymentLinkUriApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProductAll: t.procedure
    .input(
      z.object({
        'queryOptions.page': z.int32().exactOptional(),
        'queryOptions.pageSize': z.int32().exactOptional(),
      }),
    )
    .output(ListResultProductDetailsApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProductDelete: t.procedure
    .input(ProductDeleteApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProductDetails: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ProductFullDetailsApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProductNew: t.procedure
    .input(ProductCreateApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProductUpdate: t.procedure.input(ProductUpdateApiModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTaxAll: t.procedure.output(z.array(TaxDetailsApiModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTaxDelete: t.procedure
    .input(TaxDeleteApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaxNew: t.procedure
    .input(TaxCreateApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaxUpdate: t.procedure.input(TaxUpdateApiModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiWorktypeAll: t.procedure.output(z.array(WorkTypeDetailsApiModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWorktypeDelete: t.procedure
    .input(WorkTypeDeleteApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorktypeDetails: t.procedure
    .input(z.object({ workTypeId: z.int32() }))
    .output(WorkTypeDetailsApiModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorktypeNew: t.procedure
    .input(WorkTypeCreateApiModelSchema)
    .output(z.int32())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorktypeSearch: t.procedure
    .input(
      z.object({
        'queryOptions.query': z.string().exactOptional(),
        'queryOptions.orderBy': z.string().exactOptional(),
        'queryOptions.order': z.enum(['None', 'Asc', 'Desc']).exactOptional(),
        'queryOptions.page': z.int32().exactOptional(),
        'queryOptions.pageSize': z.int32().exactOptional(),
      }),
    )
    .output(z.array(WorkTypeDetailsApiModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorktypeUpdate: t.procedure.input(WorkTypeUpdateApiModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
