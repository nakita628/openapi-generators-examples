import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CurrencyCodeSchema,
  DisputeSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TransactionEmbedSchema,
  TransactionLinkSchema,
} from '../components'

export const getDisputes = os
  .route({
    method: 'GET',
    path: '/disputes',
    tags: ['Disputes'],
    summary: 'Retrieve a list of disputes',
    description: 'Retrieve a list of disputes.\n',
    successDescription: 'A list of disputes was retrieved successfully.',
  })
  .input(
    type({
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
      'q?': type('string'),
      'expand?': type('string'),
    }),
  )
  .output(type(DisputeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDisputes = os
  .route({
    method: 'POST',
    path: '/disputes',
    tags: ['Disputes'],
    summary: 'Create a dispute',
    description: 'Create a dispute.\n',
    successStatus: 201,
    successDescription: 'Dispute was created.',
  })
  .input(DisputeSchema)
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDisputesId = os
  .route({
    method: 'GET',
    path: '/disputes/{id}',
    tags: ['Disputes'],
    summary: 'Retrieve a dispute',
    description: 'Retrieve a dispute with specified identifier string.\n',
    successDescription: 'Dispute was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDisputesId = os
  .route({
    method: 'PUT',
    path: '/disputes/{id}',
    tags: ['Disputes'],
    summary: 'Create or update a Dispute with predefined ID',
    description: 'Create or update a Dispute with predefined identifier string.\n',
    successDescription: 'Dispute was updated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_embedded?': type(type(TransactionEmbedSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        ),
      '_links?': type(type(type(SelfLinkSchema).or(TransactionLinkSchema)).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'acquirerReferenceNumber?': type('string').describe(
        "The dispute's acquirer reference number.",
      ),
      amount: type('number').describe('The dispute amount.'),
      'caseId?': type('string').describe('The case ID for the dispute.'),
      'category?': type(
        "'fraud' | 'unrecognized' | 'product-not-received' | 'product-unacceptable' | 'product-not-refunded' | 'duplicate' | 'subscription-canceled' | 'uncategorized'",
      ).describe("The dispute's category."),
      'createdTime?': ServerTimestampSchema.describe('Dispute created time.'),
      currency: CurrencyCodeSchema,
      'customerId?': type('string').describe("The dispute's customer ID."),
      'deadlineTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Dispute deadline time.'),
      postedTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Dispute posted time.'),
      'rawResponse?': type('string').describe('Dispute raw response from gateway.'),
      reasonCode: type
        .enumerated(
          '1000',
          '10.1',
          '10.2',
          '10.3',
          '10.4',
          '10.5',
          '11.1',
          '11.2',
          '11.3',
          '12',
          '12.1',
          '12.2',
          '12.3',
          '12.4',
          '12.5',
          '12.6',
          '12.7',
          '13.1',
          '13.2',
          '13.3',
          '13.4',
          '13.5',
          '13.6',
          '13.7',
          '13.8',
          '13.9',
          '2',
          '30',
          '31',
          '35',
          '37',
          '40',
          '41',
          '42',
          '46',
          '47',
          '49',
          '50',
          '53',
          '54',
          '55',
          '57',
          '59',
          '60',
          '62',
          '7',
          '70',
          '71',
          '72',
          '73',
          '74',
          '75',
          '76',
          '77',
          '79',
          '8',
          '80',
          '81',
          '82',
          '83',
          '85',
          '86',
          '93',
          '00',
          '63',
          'A01',
          'A02',
          'A08',
          'F10',
          'F14',
          'F22',
          'F24',
          'F29',
          'C02',
          'C04',
          'C05',
          'C08',
          'C14',
          'C18',
          'C28',
          'C31',
          'C32',
          'M10',
          'M49',
          'P01',
          'P03',
          'P04',
          'P05',
          'P07',
          'P08',
          'P22',
          'P23',
          'R03',
          'R13',
          'M01',
          'FR1',
          'FR4',
          'FR6',
          'AL',
          'AP',
          'AW',
          'CA',
          'CD',
          'CR',
          'DA',
          'DP',
          'DP1',
          'EX',
          'IC',
          'IN',
          'IS',
          'LP',
          'N',
          'NA',
          'NC',
          'P',
          'RG',
          'RM',
          'RN1',
          'RN2',
          'SV',
          'TF',
          'TNM',
          'UA01',
          'UA02',
          'UA32',
          'UA99',
          'UA03',
          'UA10',
          'UA11',
          'UA12',
          'UA18',
          'UA20',
          'UA21',
          'UA22',
          'UA23',
          'UA28',
          'UA30',
          'UA31',
          'UA38',
          'duplicate',
          'fraudulent',
          'subscription_canceled',
          'product_unacceptable',
          'product_not_received',
          'unrecognized',
          'credit_not_processed',
          'customer_initiated',
          'incorrect_account_details',
          'insufficient_funds',
          'bank_cannot_process',
          'debit_not_authorized',
          'general',
          'pre-chargeback-alert',
          '0',
          '1',
          '2',
          '3',
          '4',
          '5',
          '6',
          '7',
          '9',
          '51',
          'A',
          'B',
        )
        .describe("The dispute's reason code."),
      'resolvedTime?': ServerTimestampSchema.describe('Dispute resolved time.'),
      status: type(
        "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown'",
      ).describe("The dispute's status."),
      transactionId: type('string').describe("The dispute's transaction ID."),
      type: type(
        "'information-request' | 'first-chargeback' | 'second-chargeback' | 'arbitration' | 'fraud' | 'ethoca-alert' | 'verifi-alert'",
      ).describe("The dispute's type."),
      'updatedTime?': ServerTimestampSchema.describe('Dispute updated time.'),
    }),
  )
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
