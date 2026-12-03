import { os } from '@orpc/server'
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

export const getApiClientAll = os
  .route({
    method: 'GET',
    path: '/api/client/all',
    tags: ['Client'],
    summary: 'Return all clients for the account',
  })
  .output(z.array(ClientDetailsApiModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClientCandelete = os
  .route({
    method: 'GET',
    path: '/api/client/candelete',
    tags: ['Client'],
    summary: 'Check if the provided client can be deleted',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiClientDelete = os
  .route({
    method: 'POST',
    path: '/api/client/delete',
    tags: ['Client'],
    summary: 'Delete an existing client',
  })
  .input(ClientDeleteApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClientDetails = os
  .route({
    method: 'GET',
    path: '/api/client/details',
    tags: ['Client'],
    summary: 'Return client details. Activities and invoices included.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ClientDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiClientNew = os
  .route({ method: 'POST', path: '/api/client/new', tags: ['Client'], summary: 'Create a client' })
  .input(ClientCreateApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiClientUpdate = os
  .route({
    method: 'POST',
    path: '/api/client/update',
    tags: ['Client'],
    summary: 'Update an existing client',
    successStatus: 204,
  })
  .input(ClientUpdateApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEstimationAll = os
  .route({
    method: 'GET',
    path: '/api/estimation/all',
    tags: ['Estimation'],
    summary: 'Return all estimation for the account',
  })
  .input(
    z.object({
      'queryOptions.page': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'queryOptions.pageSize': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(ListResultEstimationDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEstimationChangestatus = os
  .route({
    method: 'POST',
    path: '/api/estimation/changestatus',
    tags: ['Estimation'],
    summary: 'Change estimation status',
  })
  .input(EstimationChangeStatusApiModelSchema)
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEstimationConvert = os
  .route({
    method: 'POST',
    path: '/api/estimation/convert',
    tags: ['Estimation'],
    summary: 'Convert the estimation to an invoice',
  })
  .input(z.int32())
  .output(InvoiceFullDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEstimationDelete = os
  .route({
    method: 'POST',
    path: '/api/estimation/delete',
    tags: ['Estimation'],
    summary: 'Delete an existing estimation',
  })
  .input(EstimationDeleteApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEstimationDetails = os
  .route({
    method: 'GET',
    path: '/api/estimation/details',
    tags: ['Estimation'],
    summary: 'Return estimation data',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(EstimationFullDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEstimationNew = os
  .route({
    method: 'POST',
    path: '/api/estimation/new',
    tags: ['Estimation'],
    summary: 'Create an estimation',
  })
  .input(EstimationCreateApiModelSchema)
  .output(EstimationFullDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEstimationSendtoclient = os
  .route({
    method: 'POST',
    path: '/api/estimation/sendtoclient',
    tags: ['Estimation'],
    summary: 'Send the provided estimation to the client',
  })
  .input(SendEstimationToClientApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEstimationStatus = os
  .route({
    method: 'GET',
    path: '/api/estimation/status',
    tags: ['Estimation'],
    summary: 'Retrieve the status of the estimation',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.enum(['Draft', 'Accepted', 'Rejected']))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEstimationUpdate = os
  .route({
    method: 'POST',
    path: '/api/estimation/update',
    tags: ['Estimation'],
    summary: 'Update an existing estimation',
  })
  .input(EstimationUpdateApiModelSchema)
  .output(EstimationFullDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEstimationUri = os
  .route({
    method: 'GET',
    path: '/api/estimation/uri',
    tags: ['Estimation'],
    summary: "Return the unique url to the client's invoice",
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(EstimationUriApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGeneralCountries = os
  .route({
    method: 'GET',
    path: '/api/general/countries',
    tags: ['General'],
    summary: 'Return all of the platform supported countries',
  })
  .output(z.array(CountryDetailsApiModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGeneralCurrencies = os
  .route({
    method: 'GET',
    path: '/api/general/currencies',
    tags: ['General'],
    summary: 'Return all of the platform supported currencies',
  })
  .output(z.array(CurrencyDetailsApiModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGeneralDateformats = os
  .route({
    method: 'GET',
    path: '/api/general/dateformats',
    tags: ['General'],
    summary: 'Return all of the platform supported Date Formats',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGeneralUilanguages = os
  .route({
    method: 'GET',
    path: '/api/general/uilanguages',
    tags: ['General'],
    summary: 'Return all of the platform supported UI languages',
  })
  .output(z.array(UILanguageDetailsApiModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInvoiceAll = os
  .route({
    method: 'GET',
    path: '/api/invoice/all',
    tags: ['Invoice'],
    summary: 'Return all invoices for the account',
  })
  .input(
    z.object({
      'queryOptions.page': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'queryOptions.pageSize': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(ListResultInvoiceDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInvoiceAllcategories = os
  .route({
    method: 'GET',
    path: '/api/invoice/allcategories',
    tags: ['Invoice'],
    summary: 'Return all invoice categories for the account',
  })
  .input(z.object({ query: z.string().exactOptional() }))
  .output(ListResultInvoiceCategoryApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvoiceChangestatus = os
  .route({
    method: 'POST',
    path: '/api/invoice/changestatus',
    tags: ['Invoice'],
    summary: 'Change invoice status',
  })
  .input(ChangeStatusApiModelSchema)
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvoiceDelete = os
  .route({
    method: 'POST',
    path: '/api/invoice/delete',
    tags: ['Invoice'],
    summary: 'Delete an existing invoice',
  })
  .input(InvoiceDeleteApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvoiceDeletecategory = os
  .route({
    method: 'POST',
    path: '/api/invoice/deletecategory',
    tags: ['Invoice'],
    summary: 'Delete an existing invoice category',
  })
  .input(InvoiceCategoryDeleteApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInvoiceDetails = os
  .route({
    method: 'GET',
    path: '/api/invoice/details',
    tags: ['Invoice'],
    summary: 'Return invoice data',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(InvoiceFullDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvoiceNew = os
  .route({
    method: 'POST',
    path: '/api/invoice/new',
    tags: ['Invoice'],
    summary: 'Create an invoice',
  })
  .input(InvoiceCreateApiModelSchema)
  .output(InvoiceFullDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvoiceNewcategory = os
  .route({
    method: 'POST',
    path: '/api/invoice/newcategory',
    tags: ['Invoice'],
    summary: 'Create an invoice category',
  })
  .input(InvoiceCategoryCreateApiModelSchema)
  .output(InvoiceCategoryApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInvoicePdf = os
  .route({
    method: 'GET',
    path: '/api/invoice/pdf',
    tags: ['Invoice'],
    summary: 'Return the PDF for the invoice',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      signedVersion: z.stringbool().exactOptional(),
    }),
  )
  .output(InvoiceUriApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvoiceSendtoaccountant = os
  .route({
    method: 'POST',
    path: '/api/invoice/sendtoaccountant',
    tags: ['Invoice'],
    summary: 'Send the provided invoice to the accountant',
  })
  .input(SendInvoiceToAccountantApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvoiceSendtoclient = os
  .route({
    method: 'POST',
    path: '/api/invoice/sendtoclient',
    tags: ['Invoice'],
    summary: 'Send the provided invoice to the client',
  })
  .input(SendInvoiceToClientApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInvoiceStatus = os
  .route({
    method: 'GET',
    path: '/api/invoice/status',
    tags: ['Invoice'],
    summary: 'Retrieve the status of the invoice',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvoiceUpdate = os
  .route({
    method: 'POST',
    path: '/api/invoice/update',
    tags: ['Invoice'],
    summary: 'Update an existing invoice',
  })
  .input(InvoiceUpdateApiModelSchema)
  .output(InvoiceFullDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvoiceUpdatecategory = os
  .route({
    method: 'POST',
    path: '/api/invoice/updatecategory',
    tags: ['Invoice'],
    summary: 'Update an existing invoice category',
  })
  .input(InvoiceCategoryUpdateApiModelSchema)
  .output(InvoiceCategoryApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInvoiceUri = os
  .route({
    method: 'GET',
    path: '/api/invoice/uri',
    tags: ['Invoice'],
    summary: "Return the unique url to the client's invoice",
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(InvoiceUriApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrderAll = os
  .route({
    method: 'GET',
    path: '/api/order/all',
    tags: ['Order'],
    summary: 'Return all orders for the account',
  })
  .input(
    z.object({
      'queryOptions.page': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'queryOptions.pageSize': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(ListResultOrderDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOrderChangeshippingdetails = os
  .route({
    method: 'POST',
    path: '/api/order/changeshippingdetails',
    tags: ['Order'],
    summary: 'Change order shipping details',
    successStatus: 204,
  })
  .input(
    z.object({
      orderId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
      CountryId: z.int32().meta({ description: 'Client country id' }).exactOptional(),
      Email: z.string().meta({ description: 'Client email' }).exactOptional(),
      Name: z.string().meta({ description: 'Client name' }).exactOptional(),
      PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOrderChangestatus = os
  .route({
    method: 'POST',
    path: '/api/order/changestatus',
    tags: ['Order'],
    summary: 'Change order status',
    successStatus: 204,
  })
  .input(ChangeOrderStatusApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOrderDelete = os
  .route({
    method: 'POST',
    path: '/api/order/delete',
    tags: ['Order'],
    summary: 'Delete an existing order',
  })
  .input(OrderDeleteApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrderDetails = os
  .route({
    method: 'GET',
    path: '/api/order/details',
    tags: ['Order'],
    summary: 'Return order details',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(OrderFullDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOrderNew = os
  .route({ method: 'POST', path: '/api/order/new', tags: ['Order'], summary: 'Create an order' })
  .input(OrderCreateApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPaymentSupported = os
  .route({
    method: 'GET',
    path: '/api/payment/supported',
    tags: ['Payment'],
    summary: 'Return all supported payment gateways (no currencies means all are supported)',
  })
  .output(z.array(PaymentGatewayDetailsApiModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPaymentlinkAll = os
  .route({
    method: 'GET',
    path: '/api/paymentlink/all',
    tags: ['PaymentLink'],
    summary: 'Create a payment link',
  })
  .input(
    z.object({
      'queryOptions.page': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'queryOptions.pageSize': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(ListResultPaymentLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPaymentlinkDelete = os
  .route({
    method: 'POST',
    path: '/api/paymentlink/delete',
    tags: ['PaymentLink'],
    summary: 'Delete an existing payment link',
  })
  .input(PaymentLinkSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPaymentlinkNew = os
  .route({
    method: 'POST',
    path: '/api/paymentlink/new',
    tags: ['PaymentLink'],
    summary: 'Create a payment link',
  })
  .input(PaymentLinkSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPaymentlinkUri = os
  .route({
    method: 'GET',
    path: '/api/paymentlink/uri',
    tags: ['PaymentLink'],
    summary: "Return the unique url to the client's payment link",
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(PaymentLinkUriApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProductAll = os
  .route({
    method: 'GET',
    path: '/api/product/all',
    tags: ['Product'],
    summary: 'Return all products for the account',
  })
  .input(
    z.object({
      'queryOptions.page': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'queryOptions.pageSize': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(ListResultProductDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProductDelete = os
  .route({
    method: 'POST',
    path: '/api/product/delete',
    tags: ['Product'],
    summary: 'Delete an existing product',
  })
  .input(ProductDeleteApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProductDetails = os
  .route({
    method: 'GET',
    path: '/api/product/details',
    tags: ['Product'],
    summary: 'Return product details',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ProductFullDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProductNew = os
  .route({
    method: 'POST',
    path: '/api/product/new',
    tags: ['Product'],
    summary: 'Create a product',
  })
  .input(ProductCreateApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProductUpdate = os
  .route({
    method: 'POST',
    path: '/api/product/update',
    tags: ['Product'],
    summary: 'Update an existing product',
    successStatus: 204,
  })
  .input(ProductUpdateApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaxAll = os
  .route({
    method: 'GET',
    path: '/api/tax/all',
    tags: ['Tax'],
    summary: 'Return all taxes for the account',
  })
  .output(z.array(TaxDetailsApiModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTaxDelete = os
  .route({
    method: 'POST',
    path: '/api/tax/delete',
    tags: ['Tax'],
    summary: 'Delete an existing tax',
  })
  .input(TaxDeleteApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTaxNew = os
  .route({ method: 'POST', path: '/api/tax/new', tags: ['Tax'], summary: 'Create a tax' })
  .input(TaxCreateApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTaxUpdate = os
  .route({
    method: 'POST',
    path: '/api/tax/update',
    tags: ['Tax'],
    summary: 'Update an existing tax',
    successStatus: 204,
  })
  .input(TaxUpdateApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWorktypeAll = os
  .route({
    method: 'GET',
    path: '/api/worktype/all',
    tags: ['WorkType'],
    summary: 'Return all work types for the account',
  })
  .output(z.array(WorkTypeDetailsApiModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWorktypeDelete = os
  .route({
    method: 'POST',
    path: '/api/worktype/delete',
    tags: ['WorkType'],
    summary: 'Delete an existing work type',
  })
  .input(WorkTypeDeleteApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWorktypeDetails = os
  .route({
    method: 'GET',
    path: '/api/worktype/details',
    tags: ['WorkType'],
    summary: 'Return work type details',
  })
  .input(
    z.object({
      workTypeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(WorkTypeDetailsApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWorktypeNew = os
  .route({
    method: 'POST',
    path: '/api/worktype/new',
    tags: ['WorkType'],
    summary: 'Create a work type',
  })
  .input(WorkTypeCreateApiModelSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWorktypeSearch = os
  .route({
    method: 'GET',
    path: '/api/worktype/search',
    tags: ['WorkType'],
    summary: 'Return all work types for the account that match the query param',
  })
  .input(
    z.object({
      'queryOptions.query': z.string().exactOptional(),
      'queryOptions.orderBy': z.string().exactOptional(),
      'queryOptions.order': z.enum(['None', 'Asc', 'Desc']).exactOptional(),
      'queryOptions.page': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'queryOptions.pageSize': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(WorkTypeDetailsApiModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWorktypeUpdate = os
  .route({
    method: 'POST',
    path: '/api/worktype/update',
    tags: ['WorkType'],
    summary: 'Update an existing work type',
    successStatus: 204,
  })
  .input(WorkTypeUpdateApiModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
