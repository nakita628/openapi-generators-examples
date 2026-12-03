import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      q: z.string().exactOptional(),
      expand: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      sort: z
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
  .output(z.array(CustomerSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      expand: z.string().exactOptional(),
      fields: z.string().exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _embedded: z
        .array(z.union([LeadSourceEmbedSchema]))
        .min(1)
        .meta({
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        })
        .exactOptional(),
      _links: z
        .array(
          z.union([
            SelfLinkSchema,
            DefaultPaymentInstrumentLinkSchema,
            LeadSourceLinkSchema,
            WebsiteLinkSchema,
          ]),
        )
        .min(3)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      averageValue: CustomerAverageValueSchema.exactOptional(),
      createdTime: ServerTimestampSchema.meta({
        description: 'The customer created time.',
      }).exactOptional(),
      customFields: ResourceCustomFieldsSchema.exactOptional(),
      defaultPaymentInstrument: PaymentInstrumentSchema.exactOptional(),
      email: z
        .email()
        .meta({ description: "The customer's email.", readOnly: true })
        .exactOptional(),
      firstName: z
        .string()
        .meta({ description: "The customer's first name.", readOnly: true })
        .exactOptional(),
      invoiceCount: z
        .int()
        .meta({
          description:
            'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
          readOnly: true,
        })
        .exactOptional(),
      lastName: z
        .string()
        .meta({ description: "The customer's last name.", readOnly: true })
        .exactOptional(),
      lastPaymentTime: ServerTimestampSchema.meta({
        description: 'The most recent time of an approved payment for the customer.',
      }).exactOptional(),
      lifetimeRevenue: CustomerLifetimeRevenueSchema.exactOptional(),
      paymentCount: z
        .int()
        .meta({ description: 'The number of approved payments for the customer.', readOnly: true })
        .exactOptional(),
      paymentToken: z
        .string()
        .meta({
          description:
            'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
          writeOnly: true,
        })
        .exactOptional(),
      primaryAddress: ContactObjectSchema.exactOptional(),
      revision: z
        .int()
        .meta({
          description:
            'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
          readOnly: true,
        })
        .exactOptional(),
      tags: z
        .array(TagSchema)
        .meta({ description: "A list of customer's tags.", readOnly: true })
        .exactOptional(),
      updatedTime: ServerTimestampSchema.meta({
        description: 'The customer updated time.',
      }).exactOptional(),
      websiteId: ResourceIdSchema.meta({ description: "The website's ID." }).exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      targetCustomerId: z.string(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      sort: z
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
      q: z.string().exactOptional(),
    }),
  )
  .output(z.array(CustomerTimelineSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _links: z
        .array(SelfLinkSchema)
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      customData: z
        .object({})
        .meta({
          description:
            'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
          examples: [{ customAttribute: 'customValue', otherAttribute: 'otherValue' }],
          writeOnly: true,
        })
        .exactOptional(),
      customEventType: z
        .string()
        .min(1)
        .max(255)
        .nullable()
        .meta({
          description:
            'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
        })
        .exactOptional(),
      extraData: TimelineExtraDataSchema.exactOptional(),
      message: z
        .string()
        .meta({ description: 'The message that describes the message details.' })
        .exactOptional(),
      occurredTime: ServerTimestampSchema.meta({
        description: 'Timeline message time.',
      }).exactOptional(),
      triggeredBy: z
        .enum(['rebilly', 'app', 'direct-api'])
        .meta({ description: 'Shows who or what triggered the Timeline message.', readOnly: true })
        .exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Timeline message type.' })
        .exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      messageId: z.string(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      messageId: z.string(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(InvoiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
