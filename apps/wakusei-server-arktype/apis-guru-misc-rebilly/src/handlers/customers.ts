import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ContactObjectSchema,
  CustomerAverageValueSchema,
  CustomerLifetimeRevenueSchema,
  CustomerSchema,
  CustomerTimelineSchema,
  DefaultPaymentInstrumentLinkSchema,
  InvoiceSchema,
  LeadSourceEmbedSchema,
  LeadSourceLinkSchema,
  LeadSourceSchema,
  PaymentInstrumentSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TagSchema,
  TimelineExtraDataSchema,
  WebsiteLinkSchema,
} from '../components'

export const getCustomers = os
  .route({
    method: 'GET',
    path: '/customers',
    tags: ['Customers'],
    summary: 'Retrieve a list of customers',
    description: 'Retrieve a list of customers.\n',
    successDescription: 'A list of Customers was retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'q?': type('string'),
      'expand?': type('string'),
      'fields?': type('string'),
      'sort?': type('unknown').pipe(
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
  .output(type(CustomerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomers = os
  .route({
    method: 'POST',
    path: '/customers',
    tags: ['Customers'],
    summary: 'Create a customer (without an ID)',
    description:
      "Create a customer without a predefined ID.\nThe customer's primary address\nwill be used as the default address for payment\ninstruments, subscriptions and invoices if none\nare provided.\n\nIf you wish to create the customer with a predefined\nID (which we recommend to prevent duplication), you\nmay use our `PUT` request described below.\n\nRead our guide to [preventing duplicates](https://api-guides.rebilly.com/core-concepts/preventing-duplicates)\nto understand more.\n",
    successStatus: 201,
    successDescription: 'Customer.',
  })
  .input(CustomerSchema)
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersId = os
  .route({
    method: 'GET',
    path: '/customers/{id}',
    tags: ['Customers'],
    summary: 'Retrieve a customer',
    description: 'Retrieve a customer with specified identifier string.\n',
    successDescription: 'Customer was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'expand?': type('string'),
      'fields?': type('string'),
    }),
  )
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersId = os
  .route({
    method: 'PUT',
    path: '/customers/{id}',
    tags: ['Customers'],
    summary: 'Upsert a customer with predefined ID',
    description:
      'Create or update (upsert) a customer with predefined identifier string.\nRead our guide to [preventing duplicates](https://api-guides.rebilly.com/core-concepts/preventing-duplicates)\nto understand more.\n',
    successDescription: 'Customer.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_embedded?': type(type(LeadSourceEmbedSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        ),
      '_links?': type(
        type(
          type(
            type(type(SelfLinkSchema).or(DefaultPaymentInstrumentLinkSchema)).or(
              LeadSourceLinkSchema,
            ),
          ).or(WebsiteLinkSchema),
        ).array(),
      )
        .and(type('unknown[] >= 3'))
        .describe('The links related to resource.'),
      'averageValue?': CustomerAverageValueSchema,
      'createdTime?': ServerTimestampSchema.describe('The customer created time.'),
      'customFields?': ResourceCustomFieldsSchema,
      'defaultPaymentInstrument?': PaymentInstrumentSchema,
      'email?': type('string.email').describe("The customer's email."),
      'firstName?': type('string').describe("The customer's first name."),
      'invoiceCount?': type('number.integer').describe(
        'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
      ),
      'lastName?': type('string').describe("The customer's last name."),
      'lastPaymentTime?': ServerTimestampSchema.describe(
        'The most recent time of an approved payment for the customer.',
      ),
      'lifetimeRevenue?': CustomerLifetimeRevenueSchema,
      'paymentCount?': type('number.integer').describe(
        'The number of approved payments for the customer.',
      ),
      'paymentToken?': type('string').describe(
        'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
      ),
      'primaryAddress?': ContactObjectSchema,
      'revision?': type('number.integer').describe(
        'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ),
      'tags?': type(TagSchema).array().describe("A list of customer's tags."),
      'updatedTime?': ServerTimestampSchema.describe('The customer updated time.'),
      'websiteId?': ResourceIdSchema.describe("The website's ID."),
    }),
  )
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersId = os
  .route({
    method: 'DELETE',
    path: '/customers/{id}',
    tags: ['Customers'],
    summary: 'Merge and delete a customer',
    description: 'Merge one duplicate customer to another target customer and delete the. former.',
    successStatus: 204,
    successDescription: 'Customer has been merged and removed.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      targetCustomerId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersIdLeadSource = os
  .route({
    method: 'GET',
    path: '/customers/{id}/lead-source',
    tags: ['Customers'],
    summary: "Retrieve a customer's Lead Source",
    description: 'Retrieve a Lead Source of given customer.\n',
    successDescription: 'Lead Source was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(LeadSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersIdLeadSource = os
  .route({
    method: 'PUT',
    path: '/customers/{id}/lead-source',
    tags: ['Customers'],
    summary: 'Create a Lead Source for a customer',
    description: 'Create a Lead Source for a customer.\n',
    successStatus: 201,
    successDescription: 'Lead Source was created.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(LeadSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersIdLeadSource = os
  .route({
    method: 'DELETE',
    path: '/customers/{id}/lead-source',
    tags: ['Customers'],
    summary: 'Delete a Lead Source for a customer',
    description: 'Delete a Lead Source that belongs to a certain customer.\n',
    successStatus: 204,
    successDescription: 'Lead Source was deleted.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersIdTimeline = os
  .route({
    method: 'GET',
    path: '/customers/{id}/timeline',
    tags: ['Customers Timeline'],
    summary: 'Retrieve a list of customer timeline messages',
    description: 'Retrieve a list of customer timeline messages.\n',
    successDescription: 'A list of customer timeline messages was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'q?': type('string'),
    }),
  )
  .output(type(CustomerTimelineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersIdTimeline = os
  .route({
    method: 'POST',
    path: '/customers/{id}/timeline',
    tags: ['Customers Timeline'],
    summary: 'Create a customer Timeline comment or custom defined event',
    description: 'Create a customer Timeline comment or custom defined event.\n',
    successStatus: 201,
    successDescription: 'Customer Timeline comment or custom defined event was created.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_links?': type(type(SelfLinkSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'customData?': type({}).describe(
        'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
      ),
      'customEventType?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      )
        .or('null')
        .describe(
          'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
        ),
      'extraData?': TimelineExtraDataSchema,
      'message?': type('string').describe('The message that describes the message details.'),
      'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
      'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
        'Shows who or what triggered the Timeline message.',
      ),
      'type?': type
        .enumerated(
          'customer-comment-created',
          'customer-created',
          'primary-address-changed',
          'default-payment-instrument-changed',
          'lead-source-changed',
          'custom-fields-changed',
          'coupon-applied',
          'coupon-redeemed',
          'coupon-redemption-canceled',
          'kyc-document-created',
          'kyc-document-accepted',
          'kyc-document-manually-accepted',
          'kyc-document-rejected',
          'kyc-document-manually-rejected',
          'kyc-document-modified',
          'payment-card-expired',
          'payment-instrument-created',
          'payment-instrument-deactivated',
          'customer-bank-account-blocked',
          'customer-blocked',
          'customer-payment-card-blocked',
          'invoice-created',
          'invoice-issued',
          'invoice-abandoned',
          'invoice-voided',
          'invoice-past-due',
          'invoice-paid',
          'invoice-partially-paid',
          'invoice-disputed',
          'invoice-refunded',
          'invoice-partially-refunded',
          'order-created',
          'order-renewed',
          'order-activated',
          'order-completed',
          'order-reactivated',
          'order-canceled',
          'order-upgraded',
          'order-downgraded',
          'order-churned',
          'order-paid-early',
          'transaction-approved',
          'transaction-canceled',
          'transaction-declined',
          'transaction-abandoned',
          'transaction-refunded',
          'transaction-voided',
          'transaction-discrepancy-found',
          'transaction-amount-discrepancy-found',
          'email-message-sent',
          'custom-event-processed',
          'custom-event',
          'transaction-waiting-gateway',
          'aml-list-was-possibly-matched',
          'experian-check-performed',
        )
        .describe('Timeline message type.'),
    }),
  )
  .output(CustomerTimelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersIdTimelineMessageId = os
  .route({
    method: 'GET',
    path: '/customers/{id}/timeline/{messageId}',
    tags: ['Customers Timeline'],
    summary: 'Retrieve a customer Timeline message',
    description: 'Retrieve a customer message with specified identifier string.\n',
    successDescription: 'Customer message was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: type('string'),
    }),
  )
  .output(CustomerTimelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersIdTimelineMessageId = os
  .route({
    method: 'DELETE',
    path: '/customers/{id}/timeline/{messageId}',
    tags: ['Customers Timeline'],
    summary: 'Delete a Customer Timeline message',
    description: 'Delete a Customer Timeline message with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'Customer Timeline message was deleted.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersIdUpcomingInvoices = os
  .route({
    method: 'GET',
    path: '/customers/{id}/upcoming-invoices',
    tags: ['Invoices'],
    summary: "Retrieve customer's upcoming invoices",
    description:
      'Retrieve a list of upcoming invoices from the subscriptions which belong to. the given customer.\nThe endpoint is temporary before upcoming invoices get a complete integration.\n',
    successDescription: 'Upcoming invoices are retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'expand?': type('string'),
    }),
  )
  .output(type(InvoiceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
