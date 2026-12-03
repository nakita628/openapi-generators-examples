import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddressIdSchema,
  AddressSchema,
  BusinessIdSchema,
  BusinessSchema,
  ContactsCreateSchema,
  CountryCodeSchema,
  CreditBalanceSchema,
  CustomDataSchema,
  CustomerAuthenticationTokenSchema,
  CustomerCreateSchema,
  CustomerIdSchema,
  CustomerIncludesSchema,
  CustomerPaymentMethodSchema,
  CustomerPortalSessionSchema,
  CustomerSchema,
  EmailSchema,
  ImportMetaSchema,
  MetaSchema,
  NameSchema,
  PaginatedMetaSchema,
  StatusQuerySchema,
  StatusSchema,
  SubscriptionIdSchema,
} from '../components'

export const getCustomersCustomerIdAddresses = os
  .route({
    method: 'GET',
    path: '/customers/{customer_id}/addresses',
    tags: ['Addresses'],
    summary: 'List addresses for a customer',
    description:
      'Returns a paginated list of addresses for a customer. Use the query parameters to page through results.\n\nBy default, Paddle returns addresses that are `active`. Use the `status` query parameter to return addresses that are archived.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      customer_id: CustomerIdSchema,
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': type('string'),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusQuerySchema).array(),
        ),
      ),
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    }),
  )
  .output(type({ data: type(AddressSchema).array(), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdAddresses = os
  .route({
    method: 'POST',
    path: '/customers/{customer_id}/addresses',
    tags: ['Addresses'],
    summary: 'Create an address for a customer',
    description:
      'Creates a new address for a customer.\n\nFor tax calculation, fraud prevention, and compliance purposes, you must include a `postal_code` when creating addresses for some countries. For example, ZIP codes in the USA and postcodes in the UK. See: [Supported countries](https://developer.paddle.com/concepts/sell/supported-countries-locales)\n\nIf successful, your response includes a copy of the new address entity.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(
    type({
      customer_id: CustomerIdSchema,
      'id?': AddressIdSchema,
      'description?': type('string | null').describe('Memorable description for this address.'),
      'first_line?': type('string | null').describe('First line of this address.'),
      'second_line?': type('string | null').describe('Second line of this address.'),
      'city?': type('string | null').describe('City of this address.'),
      'postal_code?': type('string | null').describe(
        'ZIP or postal code of this address. Required for some countries.',
      ),
      'region?': type('string | null').describe('State, county, or region of this address.'),
      country_code: CountryCodeSchema.describe(
        'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
      ),
      'custom_data?': type(CustomDataSchema)
        .or('null')
        .describe('Your own structured key-value data.'),
      'import_meta?': type(ImportMetaSchema)
        .or('null')
        .describe('Import information for this entity. `null` if this entity is not imported.'),
    }),
  )
  .output(type({ data: AddressSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/customers/{customer_id}/addresses/{address_id}',
    tags: ['Addresses'],
    summary: 'Get an address for a customer',
    description: 'Returns an address for a customer using its ID and related customer ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ address_id: type('string'), customer_id: CustomerIdSchema }))
  .output(type({ data: AddressSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCustomersCustomerIdAddressesAddressId = os
  .route({
    method: 'PATCH',
    path: '/customers/{customer_id}/addresses/{address_id}',
    tags: ['Addresses'],
    summary: 'Update an address for a customer',
    description:
      'Updates an address for a customer using its ID and related customer ID.\n\nIf successful, your response includes a copy of the updated address entity.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      address_id: type('string'),
      customer_id: CustomerIdSchema,
      'description?': type('string | null').describe('Memorable description for this address.'),
      'first_line?': type('string | null').describe('First line of this address.'),
      'second_line?': type('string | null').describe('Second line of this address.'),
      'city?': type('string | null').describe('City of this address.'),
      'postal_code?': type('string | null').describe(
        'ZIP or postal code of this address. Required for some countries.',
      ),
      'region?': type('string | null').describe('State, county, or region of this address.'),
      'country_code?': CountryCodeSchema.describe(
        'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
      ),
      'custom_data?': type(CustomDataSchema)
        .or('null')
        .describe('Your own structured key-value data.'),
      'status?': StatusSchema,
    }),
  )
  .output(type({ data: AddressSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdBusinesses = os
  .route({
    method: 'GET',
    path: '/customers/{customer_id}/businesses',
    tags: ['Businesses'],
    summary: 'List businesses for a customer',
    description:
      'Returns a paginated list of businesses for a customer. Use the query parameters to page through results.\n\nBy default, Paddle returns businesses that are `active`. Use the `status` query parameter to return businesses that are archived.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      customer_id: CustomerIdSchema,
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': type('string'),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusQuerySchema).array(),
        ),
      ),
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    }),
  )
  .output(type({ data: type(BusinessSchema).array(), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdBusinesses = os
  .route({
    method: 'POST',
    path: '/customers/{customer_id}/businesses',
    tags: ['Businesses'],
    summary: 'Create a business for a customer',
    description:
      'Creates a new business for a customer.\n\nIf successful, your response includes a copy of the new business entity.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(
    type({
      customer_id: CustomerIdSchema,
      'id?': BusinessIdSchema,
      name: NameSchema.describe('Name of this business.'),
      'company_number?': type('string | null').describe('Company number for this business.'),
      'tax_identifier?': type('string | null').describe('Tax or VAT Number for this business.'),
      'contacts?': type(type(ContactsCreateSchema).array())
        .or('null')
        .describe(
          'List of contacts related to this business, typically used for sending invoices.',
        ),
      'custom_data?': type(CustomDataSchema)
        .or('null')
        .describe('Your own structured key-value data.'),
      'import_meta?': type(ImportMetaSchema)
        .or('null')
        .describe('Import information for this entity. `null` if this entity is not imported.'),
    }),
  )
  .output(type({ data: BusinessSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdBusinessesBusinessId = os
  .route({
    method: 'GET',
    path: '/customers/{customer_id}/businesses/{business_id}',
    tags: ['Businesses'],
    summary: 'Get a business for a customer',
    description: 'Returns a business for a customer using its ID and related customer ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ business_id: type('string'), customer_id: CustomerIdSchema }))
  .output(type({ data: BusinessSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCustomersCustomerIdBusinessesBusinessId = os
  .route({
    method: 'PATCH',
    path: '/customers/{customer_id}/businesses/{business_id}',
    tags: ['Businesses'],
    summary: 'Update a business for a customer',
    description:
      'Updates a business for a customer using its ID and related customer ID.\n\nIf successful, your response includes a copy of the updated business entity.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      business_id: type('string'),
      customer_id: CustomerIdSchema,
      'name?': NameSchema.describe('Name of this business.'),
      'company_number?': type('string | null').describe('Company number for this business.'),
      'tax_identifier?': type('string | null').describe('Tax or VAT Number for this business.'),
      'status?': StatusSchema,
      'contacts?': type(type(ContactsCreateSchema).array())
        .or('null')
        .describe(
          'List of contacts related to this business, typically used for sending invoices.',
        ),
      'custom_data?': type(CustomDataSchema)
        .or('null')
        .describe('Your own structured key-value data.'),
    }),
  )
  .output(type({ data: BusinessSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomers = os
  .route({
    method: 'GET',
    path: '/customers',
    tags: ['Customers'],
    summary: 'List customers',
    description:
      'Returns a paginated list of customers. Use the query parameters to page through results.\n\nBy default, Paddle returns customers that are `active`. Use the `status` query parameter to return customers that are archived.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'email?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
      ),
      'order_by?': type('string'),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusQuerySchema).array(),
        ),
      ),
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    }),
  )
  .output(type({ data: type(CustomerSchema).array(), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomers = os
  .route({
    method: 'POST',
    path: '/customers',
    tags: ['Customers'],
    summary: 'Create a customer',
    description:
      'Creates a new customer.\n\nIf successful, your response includes a copy of the new customer entity.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(CustomerCreateSchema)
  .output(type({ data: CustomerSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerId = os
  .route({
    method: 'GET',
    path: '/customers/{customer_id}',
    tags: ['Customers'],
    summary: 'Get a customer',
    description: 'Returns a customer using its ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ customer_id: CustomerIdSchema }))
  .output(type({ data: CustomerIncludesSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCustomersCustomerId = os
  .route({
    method: 'PATCH',
    path: '/customers/{customer_id}',
    tags: ['Customers'],
    summary: 'Update a customer',
    description:
      'Updates a customer using its ID.\n\nIf successful, your response includes a copy of the updated customer entity.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      customer_id: CustomerIdSchema,
      'name?': type(NameSchema)
        .or('null')
        .describe(
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
        ),
      'email?': EmailSchema.describe('Email address for this customer.'),
      'marketing_consent?': type('boolean').describe(
        'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
      ),
      'status?': StatusSchema,
      'custom_data?': type(CustomDataSchema)
        .or('null')
        .describe('Your own structured key-value data.'),
      'locale?': type('string').describe('Valid IETF BCP 47 short form locale tag.'),
      'import_meta?': type(ImportMetaSchema)
        .or('null')
        .describe('Import information for this entity. `null` if this entity is not imported.'),
    }),
  )
  .output(type({ data: CustomerSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdCreditBalances = os
  .route({
    method: 'GET',
    path: '/customers/{customer_id}/credit-balances',
    tags: ['Customers'],
    summary: 'List credit balances for a customer',
    description:
      "Returns a list of credit balances for each currency for a customer. Each balance has three totals:\n\n* `available`: total available to use.\n* `reserved`: total temporarily reserved for billed transactions.\n* `used`: total amount of credit used.\n\nCredit is added to the `available` total initially. When used, it moves to the `used` total.\n\nThe `reserved` total is used when a credit balance is applied to a transaction that's marked as `billed`, like when working with an issued invoice. It's not available for other transactions at this point, but isn't considered `used` until the transaction is completed. If a `billed` transaction is `canceled`, any reserved credit moves back to `available`.\n\nCredit balances are created automatically by Paddle when you take an action that results in Paddle creating a credit for a customer, like making prorated changes to a subscription. An empty `data` array is returned where a customer has no credit balances.\n\nThe response is not paginated.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      customer_id: CustomerIdSchema,
      'currency_code?': type('unknown').pipe(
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
  .output(type({ data: type(CreditBalanceSchema).array(), meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdAuthToken = os
  .route({
    method: 'POST',
    path: '/customers/{customer_id}/auth-token',
    tags: ['Customers'],
    summary: 'Generate an authentication token for a customer',
    description:
      "Generates an authentication token for a customer. You can pass a generated authentication token to Paddle.js when opening a checkout to let customers work with saved payment methods.\n\nAuthentication tokens are temporary and shouldn't be cached. They're valid until the `expires_at` date returned in the response.",
    successDescription: 'The request has succeeded.',
  })
  .input(type({ customer_id: CustomerIdSchema }))
  .output(type({ data: CustomerAuthenticationTokenSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersCustomerIdPortalSessions = os
  .route({
    method: 'POST',
    path: '/customers/{customer_id}/portal-sessions',
    tags: ['Customer portals'],
    summary: 'Create a customer portal session',
    description:
      "Creates a customer portal session for a customer.\n\nThe [customer portal](https://developer.paddle.com/concepts/customer-portal) is a secure, Paddle-hosted site that allows\ncustomers to manage their own subscriptions, payments, and account information without you having to build custom billing screens.\n\nCustomers can:\n\n* View transaction history\n* Download invoices\n* Update payment methods\n* Manage their subscriptions including making changes or cancellations\n* Revise details on completed transactions\n\nYou can create a customer portal session to generate authenticated links for a customer\nso that they're automatically signed in to the portal. It's typically used when linking to\nthe customer portal from your app where customers are already authenticated.\n\nYou can include an array of `subscription_ids` to generate authenticated portal links that let customers make\nchanges to their subscriptions. You can use these links as part of subscription management workflows rather than\nbuilding your own billing screens.\n\nCustomer portal sessions are temporary and shouldn't be cached.\n\nThe customer portal is fully hosted by Paddle. For security and the best customer experience, don't embed the customer\nportal in an iframe.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(
    type({
      customer_id: CustomerIdSchema,
      'subscription_ids?': type(type(SubscriptionIdSchema).array())
        .and(type('unknown[] <= 25'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('List of subscriptions to create authenticated customer portal deep links for.'),
    }),
  )
  .output(type({ data: CustomerPortalSessionSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdPaymentMethods = os
  .route({
    method: 'GET',
    path: '/customers/{customer_id}/payment-methods',
    tags: ['Payment methods'],
    summary: 'List payment methods for a customer',
    description:
      'Returns a paginated list of payment methods that a customer has saved.  Use the query parameters to page through results.\n\nCustomers can choose to save payment methods when purchasing one-time items and subscriptions by checking a box when completing checkout. You can present customers with their saved payment methods when they make a purchase in the future.\n\nReturns an empty list where customers have not saved any payment methods, or have deleted all previously saved payment methods.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      customer_id: CustomerIdSchema,
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'address_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'order_by?': type('string'),
      'supports_checkout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ data: type(CustomerPaymentMethodSchema).array(), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdPaymentMethodsPaymentMethodId = os
  .route({
    method: 'GET',
    path: '/customers/{customer_id}/payment-methods/{payment_method_id}',
    tags: ['Payment methods'],
    summary: 'Get a payment method for a customer',
    description: 'Returns a payment method for a customer using its ID and related customer ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ customer_id: CustomerIdSchema, payment_method_id: type('string') }))
  .output(type({ data: CustomerPaymentMethodSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersCustomerIdPaymentMethodsPaymentMethodId = os
  .route({
    method: 'DELETE',
    path: '/customers/{customer_id}/payment-methods/{payment_method_id}',
    tags: ['Payment methods'],
    summary: 'Delete a payment method for a customer',
    description:
      "Deletes a customer payment method using its ID.\n\nDeleted payment methods are no longer saved and presented to the customer for future purchases.\n\nSaved payment methods can't be deleted if tied to an `active`, `trialing`, `paused`, or `past_due` subscription. Update the subscription's payment method first, then delete the saved payment method.\n\nThere's no way to recover a deleted saved payment method. It's permanently removed from that customer.",
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(type({ customer_id: CustomerIdSchema, payment_method_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
