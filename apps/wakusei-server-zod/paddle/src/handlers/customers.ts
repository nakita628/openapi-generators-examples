import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      customer_id: CustomerIdSchema,
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(StatusQuerySchema),
            )
            .default(['active']),
        )
        .exactOptional(),
      search: z.string().max(100).exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(AddressSchema), meta: PaginatedMetaSchema }))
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
    z.object({
      customer_id: CustomerIdSchema,
      id: AddressIdSchema.meta({ readOnly: true }).exactOptional(),
      description: z
        .union([z.string(), z.null()])
        .meta({ description: 'Memorable description for this address.', examples: ['Paddle.com'] })
        .exactOptional(),
      first_line: z
        .union([z.string(), z.null()])
        .meta({ description: 'First line of this address.', examples: ['3811 Ditmars Blvd'] })
        .exactOptional(),
      second_line: z
        .union([z.string(), z.null()])
        .meta({ description: 'Second line of this address.' })
        .exactOptional(),
      city: z
        .union([z.string(), z.null()])
        .meta({ description: 'City of this address.', examples: ['Astoria'] })
        .exactOptional(),
      postal_code: z
        .union([z.string(), z.null()])
        .meta({
          description: 'ZIP or postal code of this address. Required for some countries.',
          examples: ['11105-1803'],
        })
        .exactOptional(),
      region: z
        .union([z.string(), z.null()])
        .meta({ description: 'State, county, or region of this address.', examples: ['NY'] })
        .exactOptional(),
      country_code: CountryCodeSchema.meta({
        description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
      }),
      custom_data: z
        .union([CustomDataSchema, z.null()])
        .meta({ description: 'Your own structured key-value data.' })
        .exactOptional(),
      import_meta: z
        .union([ImportMetaSchema, z.null()])
        .meta({
          description: 'Import information for this entity. `null` if this entity is not imported.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: AddressSchema, meta: MetaSchema }))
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
  .input(z.object({ address_id: z.string(), customer_id: CustomerIdSchema }))
  .output(z.object({ data: AddressSchema, meta: MetaSchema }))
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
    z.object({
      address_id: z.string(),
      customer_id: CustomerIdSchema,
      description: z
        .union([z.string(), z.null()])
        .meta({ description: 'Memorable description for this address.', examples: ['Paddle.com'] })
        .exactOptional(),
      first_line: z
        .union([z.string(), z.null()])
        .meta({ description: 'First line of this address.', examples: ['3811 Ditmars Blvd'] })
        .exactOptional(),
      second_line: z
        .union([z.string(), z.null()])
        .meta({ description: 'Second line of this address.' })
        .exactOptional(),
      city: z
        .union([z.string(), z.null()])
        .meta({ description: 'City of this address.', examples: ['Astoria'] })
        .exactOptional(),
      postal_code: z
        .union([z.string(), z.null()])
        .meta({
          description: 'ZIP or postal code of this address. Required for some countries.',
          examples: ['11105-1803'],
        })
        .exactOptional(),
      region: z
        .union([z.string(), z.null()])
        .meta({ description: 'State, county, or region of this address.', examples: ['NY'] })
        .exactOptional(),
      country_code: CountryCodeSchema.meta({
        description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
      }).exactOptional(),
      custom_data: z
        .union([CustomDataSchema, z.null()])
        .meta({ description: 'Your own structured key-value data.' })
        .exactOptional(),
      status: StatusSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: AddressSchema, meta: MetaSchema }))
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
    z.object({
      customer_id: CustomerIdSchema,
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(StatusQuerySchema),
            )
            .default(['active']),
        )
        .exactOptional(),
      search: z.string().max(100).exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(BusinessSchema), meta: PaginatedMetaSchema }))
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
    z.object({
      customer_id: CustomerIdSchema,
      id: BusinessIdSchema.meta({ readOnly: true }).exactOptional(),
      name: NameSchema.meta({ description: 'Name of this business.' }),
      company_number: z
        .union([z.string(), z.null()])
        .meta({ description: 'Company number for this business.', examples: ['123456789'] })
        .exactOptional(),
      tax_identifier: z
        .union([z.string(), z.null()])
        .meta({ description: 'Tax or VAT Number for this business.', examples: ['AB0123456789'] })
        .exactOptional(),
      contacts: z
        .union([z.array(ContactsCreateSchema), z.null()])
        .meta({
          description:
            'List of contacts related to this business, typically used for sending invoices.',
        })
        .exactOptional(),
      custom_data: z
        .union([CustomDataSchema, z.null()])
        .meta({ description: 'Your own structured key-value data.' })
        .exactOptional(),
      import_meta: z
        .union([ImportMetaSchema, z.null()])
        .meta({
          description: 'Import information for this entity. `null` if this entity is not imported.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BusinessSchema, meta: MetaSchema }))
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
  .input(z.object({ business_id: z.string(), customer_id: CustomerIdSchema }))
  .output(z.object({ data: BusinessSchema, meta: MetaSchema }))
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
    z.object({
      business_id: z.string(),
      customer_id: CustomerIdSchema,
      name: NameSchema.meta({ description: 'Name of this business.' }).exactOptional(),
      company_number: z
        .union([z.string(), z.null()])
        .meta({ description: 'Company number for this business.', examples: ['123456789'] })
        .exactOptional(),
      tax_identifier: z
        .union([z.string(), z.null()])
        .meta({ description: 'Tax or VAT Number for this business.', examples: ['AB0123456789'] })
        .exactOptional(),
      status: StatusSchema.exactOptional(),
      contacts: z
        .union([z.array(ContactsCreateSchema), z.null()])
        .meta({
          description:
            'List of contacts related to this business, typically used for sending invoices.',
        })
        .exactOptional(),
      custom_data: z
        .union([CustomDataSchema, z.null()])
        .meta({ description: 'Your own structured key-value data.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BusinessSchema, meta: MetaSchema }))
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      email: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          ),
        )
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(StatusQuerySchema),
            )
            .default(['active']),
        )
        .exactOptional(),
      search: z.string().max(100).exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(CustomerSchema), meta: PaginatedMetaSchema }))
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
  .output(z.object({ data: CustomerSchema, meta: MetaSchema }))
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
  .input(z.object({ customer_id: CustomerIdSchema }))
  .output(z.object({ data: CustomerIncludesSchema, meta: MetaSchema }))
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
    z.object({
      customer_id: CustomerIdSchema,
      name: z
        .union([NameSchema, z.null()])
        .meta({
          description:
            'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
        })
        .exactOptional(),
      email: EmailSchema.meta({ description: 'Email address for this customer.' }).exactOptional(),
      marketing_consent: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        })
        .exactOptional(),
      status: StatusSchema.exactOptional(),
      custom_data: z
        .union([CustomDataSchema, z.null()])
        .meta({ description: 'Your own structured key-value data.' })
        .exactOptional(),
      locale: z
        .string()
        .default('en')
        .meta({ description: 'Valid IETF BCP 47 short form locale tag.' })
        .exactOptional(),
      import_meta: z
        .union([ImportMetaSchema, z.null()])
        .meta({
          description: 'Import information for this entity. `null` if this entity is not imported.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CustomerSchema, meta: MetaSchema }))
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
    z.object({
      customer_id: CustomerIdSchema,
      currency_code: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(CreditBalanceSchema), meta: MetaSchema }))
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
  .input(z.object({ customer_id: CustomerIdSchema }))
  .output(z.object({ data: CustomerAuthenticationTokenSchema, meta: MetaSchema }))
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
    z.object({
      customer_id: CustomerIdSchema,
      subscription_ids: z
        .array(SubscriptionIdSchema)
        .max(25)
        .refine((val) => new Set(val).size === val.length)
        .meta({
          description:
            'List of subscriptions to create authenticated customer portal deep links for.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CustomerPortalSessionSchema, meta: MetaSchema }))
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
    z.object({
      customer_id: CustomerIdSchema,
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      address_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      supports_checkout: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(CustomerPaymentMethodSchema), meta: PaginatedMetaSchema }))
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
  .input(z.object({ customer_id: CustomerIdSchema, payment_method_id: z.string() }))
  .output(z.object({ data: CustomerPaymentMethodSchema, meta: MetaSchema }))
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
  .input(z.object({ customer_id: CustomerIdSchema, payment_method_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
