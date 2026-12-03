import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
} from './components'

export const contract = {
  getApiClientAll: oc
    .route({
      method: 'GET',
      path: '/api/client/all',
      tags: ['Client'],
      summary: 'Return all clients for the account',
    })
    .output(type(ClientDetailsApiModelSchema).array()),
  getApiClientCandelete: oc
    .route({
      method: 'GET',
      path: '/api/client/candelete',
      tags: ['Client'],
      summary: 'Check if the provided client can be deleted',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type('boolean')),
  postApiClientDelete: oc
    .route({
      method: 'POST',
      path: '/api/client/delete',
      tags: ['Client'],
      summary: 'Delete an existing client',
    })
    .input(ClientDeleteApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiClientDetails: oc
    .route({
      method: 'GET',
      path: '/api/client/details',
      tags: ['Client'],
      summary: 'Return client details. Activities and invoices included.',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ClientDetailsApiModelSchema),
  postApiClientNew: oc
    .route({
      method: 'POST',
      path: '/api/client/new',
      tags: ['Client'],
      summary: 'Create a client',
    })
    .input(ClientCreateApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  postApiClientUpdate: oc
    .route({
      method: 'POST',
      path: '/api/client/update',
      tags: ['Client'],
      summary: 'Update an existing client',
      successStatus: 204,
    })
    .input(ClientUpdateApiModelSchema),
  getApiEstimationAll: oc
    .route({
      method: 'GET',
      path: '/api/estimation/all',
      tags: ['Estimation'],
      summary: 'Return all estimation for the account',
    })
    .input(
      type({
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ListResultEstimationDetailsApiModelSchema),
  postApiEstimationChangestatus: oc
    .route({
      method: 'POST',
      path: '/api/estimation/changestatus',
      tags: ['Estimation'],
      summary: 'Change estimation status',
    })
    .input(EstimationChangeStatusApiModelSchema)
    .output(type('boolean')),
  postApiEstimationConvert: oc
    .route({
      method: 'POST',
      path: '/api/estimation/convert',
      tags: ['Estimation'],
      summary: 'Convert the estimation to an invoice',
    })
    .input(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .output(InvoiceFullDetailsApiModelSchema),
  postApiEstimationDelete: oc
    .route({
      method: 'POST',
      path: '/api/estimation/delete',
      tags: ['Estimation'],
      summary: 'Delete an existing estimation',
    })
    .input(EstimationDeleteApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiEstimationDetails: oc
    .route({
      method: 'GET',
      path: '/api/estimation/details',
      tags: ['Estimation'],
      summary: 'Return estimation data',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(EstimationFullDetailsApiModelSchema),
  postApiEstimationNew: oc
    .route({
      method: 'POST',
      path: '/api/estimation/new',
      tags: ['Estimation'],
      summary: 'Create an estimation',
    })
    .input(EstimationCreateApiModelSchema)
    .output(EstimationFullDetailsApiModelSchema),
  postApiEstimationSendtoclient: oc
    .route({
      method: 'POST',
      path: '/api/estimation/sendtoclient',
      tags: ['Estimation'],
      summary: 'Send the provided estimation to the client',
    })
    .input(SendEstimationToClientApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiEstimationStatus: oc
    .route({
      method: 'GET',
      path: '/api/estimation/status',
      tags: ['Estimation'],
      summary: 'Retrieve the status of the estimation',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type("'Draft' | 'Accepted' | 'Rejected'")),
  postApiEstimationUpdate: oc
    .route({
      method: 'POST',
      path: '/api/estimation/update',
      tags: ['Estimation'],
      summary: 'Update an existing estimation',
    })
    .input(EstimationUpdateApiModelSchema)
    .output(EstimationFullDetailsApiModelSchema),
  getApiEstimationUri: oc
    .route({
      method: 'GET',
      path: '/api/estimation/uri',
      tags: ['Estimation'],
      summary: "Return the unique url to the client's invoice",
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(EstimationUriApiModelSchema),
  getApiGeneralCountries: oc
    .route({
      method: 'GET',
      path: '/api/general/countries',
      tags: ['General'],
      summary: 'Return all of the platform supported countries',
    })
    .output(type(CountryDetailsApiModelSchema).array()),
  getApiGeneralCurrencies: oc
    .route({
      method: 'GET',
      path: '/api/general/currencies',
      tags: ['General'],
      summary: 'Return all of the platform supported currencies',
    })
    .output(type(CurrencyDetailsApiModelSchema).array()),
  getApiGeneralDateformats: oc
    .route({
      method: 'GET',
      path: '/api/general/dateformats',
      tags: ['General'],
      summary: 'Return all of the platform supported Date Formats',
    })
    .output(type('string[]')),
  getApiGeneralUilanguages: oc
    .route({
      method: 'GET',
      path: '/api/general/uilanguages',
      tags: ['General'],
      summary: 'Return all of the platform supported UI languages',
    })
    .output(type(UILanguageDetailsApiModelSchema).array()),
  getApiInvoiceAll: oc
    .route({
      method: 'GET',
      path: '/api/invoice/all',
      tags: ['Invoice'],
      summary: 'Return all invoices for the account',
    })
    .input(
      type({
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ListResultInvoiceDetailsApiModelSchema),
  getApiInvoiceAllcategories: oc
    .route({
      method: 'GET',
      path: '/api/invoice/allcategories',
      tags: ['Invoice'],
      summary: 'Return all invoice categories for the account',
    })
    .input(type({ 'query?': type('string') }))
    .output(ListResultInvoiceCategoryApiModelSchema),
  postApiInvoiceChangestatus: oc
    .route({
      method: 'POST',
      path: '/api/invoice/changestatus',
      tags: ['Invoice'],
      summary: 'Change invoice status',
    })
    .input(ChangeStatusApiModelSchema)
    .output(type('boolean')),
  postApiInvoiceDelete: oc
    .route({
      method: 'POST',
      path: '/api/invoice/delete',
      tags: ['Invoice'],
      summary: 'Delete an existing invoice',
    })
    .input(InvoiceDeleteApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  postApiInvoiceDeletecategory: oc
    .route({
      method: 'POST',
      path: '/api/invoice/deletecategory',
      tags: ['Invoice'],
      summary: 'Delete an existing invoice category',
    })
    .input(InvoiceCategoryDeleteApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiInvoiceDetails: oc
    .route({
      method: 'GET',
      path: '/api/invoice/details',
      tags: ['Invoice'],
      summary: 'Return invoice data',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(InvoiceFullDetailsApiModelSchema),
  postApiInvoiceNew: oc
    .route({
      method: 'POST',
      path: '/api/invoice/new',
      tags: ['Invoice'],
      summary: 'Create an invoice',
    })
    .input(InvoiceCreateApiModelSchema)
    .output(InvoiceFullDetailsApiModelSchema),
  postApiInvoiceNewcategory: oc
    .route({
      method: 'POST',
      path: '/api/invoice/newcategory',
      tags: ['Invoice'],
      summary: 'Create an invoice category',
    })
    .input(InvoiceCategoryCreateApiModelSchema)
    .output(InvoiceCategoryApiModelSchema),
  getApiInvoicePdf: oc
    .route({
      method: 'GET',
      path: '/api/invoice/pdf',
      tags: ['Invoice'],
      summary: 'Return the PDF for the invoice',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'signedVersion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(InvoiceUriApiModelSchema),
  postApiInvoiceSendtoaccountant: oc
    .route({
      method: 'POST',
      path: '/api/invoice/sendtoaccountant',
      tags: ['Invoice'],
      summary: 'Send the provided invoice to the accountant',
    })
    .input(SendInvoiceToAccountantApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  postApiInvoiceSendtoclient: oc
    .route({
      method: 'POST',
      path: '/api/invoice/sendtoclient',
      tags: ['Invoice'],
      summary: 'Send the provided invoice to the client',
    })
    .input(SendInvoiceToClientApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiInvoiceStatus: oc
    .route({
      method: 'GET',
      path: '/api/invoice/status',
      tags: ['Invoice'],
      summary: 'Retrieve the status of the invoice',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'")),
  postApiInvoiceUpdate: oc
    .route({
      method: 'POST',
      path: '/api/invoice/update',
      tags: ['Invoice'],
      summary: 'Update an existing invoice',
    })
    .input(InvoiceUpdateApiModelSchema)
    .output(InvoiceFullDetailsApiModelSchema),
  postApiInvoiceUpdatecategory: oc
    .route({
      method: 'POST',
      path: '/api/invoice/updatecategory',
      tags: ['Invoice'],
      summary: 'Update an existing invoice category',
    })
    .input(InvoiceCategoryUpdateApiModelSchema)
    .output(InvoiceCategoryApiModelSchema),
  getApiInvoiceUri: oc
    .route({
      method: 'GET',
      path: '/api/invoice/uri',
      tags: ['Invoice'],
      summary: "Return the unique url to the client's invoice",
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(InvoiceUriApiModelSchema),
  getApiOrderAll: oc
    .route({
      method: 'GET',
      path: '/api/order/all',
      tags: ['Order'],
      summary: 'Return all orders for the account',
    })
    .input(
      type({
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ListResultOrderDetailsApiModelSchema),
  postApiOrderChangeshippingdetails: oc
    .route({
      method: 'POST',
      path: '/api/order/changeshippingdetails',
      tags: ['Order'],
      summary: 'Change order shipping details',
      successStatus: 204,
    })
    .input(
      type({
        orderId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Address?': type('string').describe('Client street and number'),
        'CountryId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Client country id',
        ),
        'Email?': type('string').describe('Client email'),
        'Name?': type('string').describe('Client name'),
        'PhoneNumber?': type('string').describe('Client phone number'),
      }),
    ),
  postApiOrderChangestatus: oc
    .route({
      method: 'POST',
      path: '/api/order/changestatus',
      tags: ['Order'],
      summary: 'Change order status',
      successStatus: 204,
    })
    .input(ChangeOrderStatusApiModelSchema),
  postApiOrderDelete: oc
    .route({
      method: 'POST',
      path: '/api/order/delete',
      tags: ['Order'],
      summary: 'Delete an existing order',
    })
    .input(OrderDeleteApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiOrderDetails: oc
    .route({
      method: 'GET',
      path: '/api/order/details',
      tags: ['Order'],
      summary: 'Return order details',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(OrderFullDetailsApiModelSchema),
  postApiOrderNew: oc
    .route({ method: 'POST', path: '/api/order/new', tags: ['Order'], summary: 'Create an order' })
    .input(OrderCreateApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiPaymentSupported: oc
    .route({
      method: 'GET',
      path: '/api/payment/supported',
      tags: ['Payment'],
      summary: 'Return all supported payment gateways (no currencies means all are supported)',
    })
    .output(type(PaymentGatewayDetailsApiModelSchema).array()),
  getApiPaymentlinkAll: oc
    .route({
      method: 'GET',
      path: '/api/paymentlink/all',
      tags: ['PaymentLink'],
      summary: 'Create a payment link',
    })
    .input(
      type({
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ListResultPaymentLinkSchema),
  postApiPaymentlinkDelete: oc
    .route({
      method: 'POST',
      path: '/api/paymentlink/delete',
      tags: ['PaymentLink'],
      summary: 'Delete an existing payment link',
    })
    .input(PaymentLinkSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  postApiPaymentlinkNew: oc
    .route({
      method: 'POST',
      path: '/api/paymentlink/new',
      tags: ['PaymentLink'],
      summary: 'Create a payment link',
    })
    .input(PaymentLinkSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiPaymentlinkUri: oc
    .route({
      method: 'GET',
      path: '/api/paymentlink/uri',
      tags: ['PaymentLink'],
      summary: "Return the unique url to the client's payment link",
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(PaymentLinkUriApiModelSchema),
  getApiProductAll: oc
    .route({
      method: 'GET',
      path: '/api/product/all',
      tags: ['Product'],
      summary: 'Return all products for the account',
    })
    .input(
      type({
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ListResultProductDetailsApiModelSchema),
  postApiProductDelete: oc
    .route({
      method: 'POST',
      path: '/api/product/delete',
      tags: ['Product'],
      summary: 'Delete an existing product',
    })
    .input(ProductDeleteApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiProductDetails: oc
    .route({
      method: 'GET',
      path: '/api/product/details',
      tags: ['Product'],
      summary: 'Return product details',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ProductFullDetailsApiModelSchema),
  postApiProductNew: oc
    .route({
      method: 'POST',
      path: '/api/product/new',
      tags: ['Product'],
      summary: 'Create a product',
    })
    .input(ProductCreateApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  postApiProductUpdate: oc
    .route({
      method: 'POST',
      path: '/api/product/update',
      tags: ['Product'],
      summary: 'Update an existing product',
      successStatus: 204,
    })
    .input(ProductUpdateApiModelSchema),
  getApiTaxAll: oc
    .route({
      method: 'GET',
      path: '/api/tax/all',
      tags: ['Tax'],
      summary: 'Return all taxes for the account',
    })
    .output(type(TaxDetailsApiModelSchema).array()),
  postApiTaxDelete: oc
    .route({
      method: 'POST',
      path: '/api/tax/delete',
      tags: ['Tax'],
      summary: 'Delete an existing tax',
    })
    .input(TaxDeleteApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  postApiTaxNew: oc
    .route({ method: 'POST', path: '/api/tax/new', tags: ['Tax'], summary: 'Create a tax' })
    .input(TaxCreateApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  postApiTaxUpdate: oc
    .route({
      method: 'POST',
      path: '/api/tax/update',
      tags: ['Tax'],
      summary: 'Update an existing tax',
      successStatus: 204,
    })
    .input(TaxUpdateApiModelSchema),
  getApiWorktypeAll: oc
    .route({
      method: 'GET',
      path: '/api/worktype/all',
      tags: ['WorkType'],
      summary: 'Return all work types for the account',
    })
    .output(type(WorkTypeDetailsApiModelSchema).array()),
  postApiWorktypeDelete: oc
    .route({
      method: 'POST',
      path: '/api/worktype/delete',
      tags: ['WorkType'],
      summary: 'Delete an existing work type',
    })
    .input(WorkTypeDeleteApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiWorktypeDetails: oc
    .route({
      method: 'GET',
      path: '/api/worktype/details',
      tags: ['WorkType'],
      summary: 'Return work type details',
    })
    .input(
      type({
        workTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(WorkTypeDetailsApiModelSchema),
  postApiWorktypeNew: oc
    .route({
      method: 'POST',
      path: '/api/worktype/new',
      tags: ['WorkType'],
      summary: 'Create a work type',
    })
    .input(WorkTypeCreateApiModelSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getApiWorktypeSearch: oc
    .route({
      method: 'GET',
      path: '/api/worktype/search',
      tags: ['WorkType'],
      summary: 'Return all work types for the account that match the query param',
    })
    .input(
      type({
        'queryOptions.query?': type('string'),
        'queryOptions.orderBy?': type('string'),
        'queryOptions.order?': type("'None' | 'Asc' | 'Desc'"),
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(WorkTypeDetailsApiModelSchema).array()),
  postApiWorktypeUpdate: oc
    .route({
      method: 'POST',
      path: '/api/worktype/update',
      tags: ['WorkType'],
      summary: 'Update an existing work type',
      successStatus: 204,
    })
    .input(WorkTypeUpdateApiModelSchema),
}
