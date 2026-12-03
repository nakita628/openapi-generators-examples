import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CurrencyCodeSchema,
  ResourceCustomFieldsSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TimelineExtraDataSchema,
  TransactionQuerySchema,
  TransactionSchema,
  TransactionTimelineSchema,
} from '../components'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'Retrieve a list of transactions',
    description: 'Retrieve a list of transactions.\n',
    successDescription: 'A list of transactions was retrieved successfully.',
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
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(TransactionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactions = os
  .route({
    method: 'POST',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'Create a transaction',
    description:
      'Create a transaction of type `sale` or `authorize`.\nThis endpoint supports two main styles of transactions:\n  1. A real-time decision and response.\n  2. User approval/interaction is required.\n\nA real-time decision is very familiar.  You send a request, and\ninspect the `result` of the response for `approved` or `declined`.\n\nHowever, many transactions, especially those for alternative\nmethods, require the user to interact with a 3rd party.  You\nmay be able to envision PayPal, for example, the user must\ngive permission to complete the payment (or accept the\nbilling agreement).\n\nEven payment cards may require user approval in the case of\n3D secure authentication.  In the event that approval is\nrequired, you will receive a response back and notice\nthat the `result` is `unknown`.  You will find that the\n`status` is `waiting-approval`. And you will find in the\n`_links` section of the response a link for the `approvalUrl`.\n\nIn this case you would either open the `approvalUrl` in an\niframe or in a pop (better workflow for mobile).\n',
    successStatus: 201,
    successDescription: 'Transaction was created.',
  })
  .input(z.object({ expand: z.string().exactOptional() }))
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsId = os
  .route({
    method: 'GET',
    path: '/transactions/{id}',
    tags: ['Transactions'],
    summary: 'Retrieve a Transaction',
    description: 'Retrieve a Transaction with specified identifier string.\n',
    successDescription: 'Transaction was retrieved successfully.',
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
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransactionsId = os
  .route({
    method: 'PATCH',
    path: '/transactions/{id}',
    tags: ['Transactions'],
    summary: 'Update a transaction',
    description: "Update a transaction's custom fields.\n",
    successDescription: 'Transaction was updated successfully.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      customFields: ResourceCustomFieldsSchema.exactOptional(),
    }),
  )
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsIdQuery = os
  .route({
    method: 'POST',
    path: '/transactions/{id}/query',
    tags: ['Transactions'],
    summary: 'Query a Transaction',
    description:
      'Query a Transaction with a specified identifier string.\nThe query will contact the gateway account to find the result and amount/currency.\nThe response should be analyzed.  If deemed appropriate, the transaction could be updated using the Transaction Update API.\n',
    successStatus: 201,
    successDescription: 'Transaction was queried successfully.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(TransactionQuerySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsIdRefund = os
  .route({
    method: 'POST',
    path: '/transactions/{id}/refund',
    tags: ['Transactions'],
    summary: 'Refund a Transaction',
    description:
      'Refund a Transaction with specified identifier string.\nNote that the refund will be in the same currency as the original transaction.\n',
    successStatus: 201,
    successDescription: 'Transaction was refunded successfully.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      amount: z.number().meta({ description: 'Refund amount.' }),
    }),
  )
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsIdTimeline = os
  .route({
    method: 'GET',
    path: '/transactions/{id}/timeline',
    tags: ['Transactions'],
    summary: 'Retrieve a list of transaction timeline messages',
    description: 'Retrieve a list of transaction timeline messages.\n',
    successDescription: 'A list of transaction timeline messages was retrieved successfully.',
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
    }),
  )
  .output(z.array(TransactionTimelineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsIdTimeline = os
  .route({
    method: 'POST',
    path: '/transactions/{id}/timeline',
    tags: ['Transactions'],
    summary: 'Create a transaction Timeline comment',
    description: 'Create a transaction Timeline comment.\n',
    successStatus: 201,
    successDescription: 'Transaction Timeline comment was created.',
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
      extraData: TimelineExtraDataSchema.exactOptional(),
      message: z
        .string()
        .meta({ description: 'The message that describes the message details.' })
        .exactOptional(),
      occurredTime: ServerTimestampSchema.meta({
        description: 'Timeline message time.',
        readOnly: true,
      }).exactOptional(),
      triggeredBy: z
        .enum(['rebilly', 'app', 'direct-api'])
        .meta({ description: 'Shows who or what triggered the Timeline message.', readOnly: true })
        .exactOptional(),
      type: z
        .enum([
          'amount-adjusted',
          'blocklist-matched',
          'bump-offer-accepted',
          'bump-offer-presented',
          'bump-offer-rejected',
          'customer-redirected-offsite',
          'customer-returned',
          'dcc-offer-accepted',
          'dcc-offer-forced',
          'dcc-offer-presented',
          'dcc-offer-rejected',
          'dispute-changed',
          'dispute-created',
          'dispute-forfeited',
          'dispute-lost',
          'dispute-responded',
          'dispute-won',
          'gateway-connection-failed',
          'gateway-connection-timed-out',
          'gateway-response-received',
          'risk-score-changed',
          'timeline-comment-created',
          'transaction-abandoned',
          'transaction-amount-discrepancy-found',
          'transaction-approved',
          'transaction-canceled',
          'transaction-capture-delayed',
          'transaction-captured',
          'transaction-declined',
          'transaction-discrepancy-found',
          'transaction-initiated',
          'transaction-reconciled',
          'transaction-refunded',
          'transaction-retried',
          'transaction-rules-processed',
          'transaction-scheduled-time-changed',
          'transaction-timeout-resolved',
          'transaction-voided',
          'transaction-waiting-gateway',
          'transaction-queried',
          'transaction-updated',
        ])
        .meta({ description: 'Timeline message type.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(TransactionTimelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsIdTimelineMessageId = os
  .route({
    method: 'GET',
    path: '/transactions/{id}/timeline/{messageId}',
    tags: ['Transactions'],
    summary: 'Retrieve a transaction Timeline message',
    description: 'Retrieve a timeline message with specified identifier string.\n',
    successDescription: 'Timeline message was retrieved successfully.',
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
  .output(TransactionTimelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransactionsIdTimelineMessageId = os
  .route({
    method: 'DELETE',
    path: '/transactions/{id}/timeline/{messageId}',
    tags: ['Transactions'],
    summary: 'Delete a Transaction Timeline message',
    description: 'Delete a Transaction Timeline message with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'Transaction Timeline message was deleted.',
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

export const postTransactionsIdUpdate = os
  .route({
    method: 'POST',
    path: '/transactions/{id}/update',
    tags: ['Transactions'],
    summary: 'Update a Transaction status',
    description:
      'Update a Transaction manually to completed status with given result with optional currency and amount.',
    successDescription: 'Transaction was updated.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      amount: z.number().meta({ description: 'The transaction amount.' }).exactOptional(),
      currency: CurrencyCodeSchema.meta({
        description: 'The transaction currency.',
      }).exactOptional(),
      result: z
        .enum(['abandoned', 'approved', 'canceled', 'declined'])
        .meta({ description: 'Transaction result.' }),
    }),
  )
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
