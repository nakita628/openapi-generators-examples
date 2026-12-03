import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      q: v.optional(v.string()),
      expand: v.optional(v.string()),
      fields: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(CustomerSchema))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      expand: v.optional(v.string()),
      fields: v.optional(v.string()),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _embedded: v.optional(
        v.pipe(
          v.pipe(v.array(v.union([LeadSourceEmbedSchema])), v.minLength(1)),
          v.description(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      _links: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.union([
                SelfLinkSchema,
                DefaultPaymentInstrumentLinkSchema,
                LeadSourceLinkSchema,
                WebsiteLinkSchema,
              ]),
            ),
            v.minLength(3),
          ),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      averageValue: v.optional(CustomerAverageValueSchema),
      createdTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('The customer created time.')),
      ),
      customFields: v.optional(ResourceCustomFieldsSchema),
      defaultPaymentInstrument: v.optional(PaymentInstrumentSchema),
      email: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description("The customer's email."),
          v.metadata({ readOnly: true }),
        ),
      ),
      firstName: v.optional(
        v.pipe(
          v.string(),
          v.description("The customer's first name."),
          v.metadata({ readOnly: true }),
        ),
      ),
      invoiceCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      lastName: v.optional(
        v.pipe(
          v.string(),
          v.description("The customer's last name."),
          v.metadata({ readOnly: true }),
        ),
      ),
      lastPaymentTime: v.optional(
        v.pipe(
          ServerTimestampSchema,
          v.description('The most recent time of an approved payment for the customer.'),
        ),
      ),
      lifetimeRevenue: v.optional(CustomerLifetimeRevenueSchema),
      paymentCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of approved payments for the customer.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      paymentToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      primaryAddress: v.optional(ContactObjectSchema),
      revision: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description("A list of customer's tags."),
          v.metadata({ readOnly: true }),
        ),
      ),
      updatedTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('The customer updated time.')),
      ),
      websiteId: v.optional(v.pipe(ResourceIdSchema, v.description("The website's ID."))),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      targetCustomerId: v.string(),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(v.array(CustomerTimelineSchema))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      customData: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
          ),
          v.metadata({
            examples: [{ customAttribute: 'customValue', otherAttribute: 'otherValue' }],
            writeOnly: true,
          }),
        ),
      ),
      customEventType: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
          v.description(
            'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
          ),
        ),
      ),
      extraData: v.optional(TimelineExtraDataSchema),
      message: v.optional(
        v.pipe(v.string(), v.description('The message that describes the message details.')),
      ),
      occurredTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('Timeline message time.')),
      ),
      triggeredBy: v.optional(
        v.pipe(
          v.picklist(['rebilly', 'app', 'direct-api']),
          v.description('Shows who or what triggered the Timeline message.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('Timeline message type.'),
        ),
      ),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      messageId: v.string(),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      messageId: v.string(),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      expand: v.optional(v.string()),
    }),
  )
  .output(v.array(InvoiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
