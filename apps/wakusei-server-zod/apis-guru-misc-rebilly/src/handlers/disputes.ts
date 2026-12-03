import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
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
      q: z.string().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(DisputeSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _embedded: z
        .array(z.union([TransactionEmbedSchema]))
        .min(1)
        .meta({
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        })
        .exactOptional(),
      _links: z
        .array(z.union([SelfLinkSchema, TransactionLinkSchema]))
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      acquirerReferenceNumber: z
        .string()
        .meta({ description: "The dispute's acquirer reference number." })
        .exactOptional(),
      amount: z.number().meta({ description: 'The dispute amount.' }),
      caseId: z.string().meta({ description: 'The case ID for the dispute.' }).exactOptional(),
      category: z
        .enum([
          'fraud',
          'unrecognized',
          'product-not-received',
          'product-unacceptable',
          'product-not-refunded',
          'duplicate',
          'subscription-canceled',
          'uncategorized',
        ])
        .meta({ description: "The dispute's category.", readOnly: true })
        .exactOptional(),
      createdTime: ServerTimestampSchema.meta({
        description: 'Dispute created time.',
      }).exactOptional(),
      currency: CurrencyCodeSchema,
      customerId: z
        .string()
        .meta({ description: "The dispute's customer ID.", readOnly: true })
        .exactOptional(),
      deadlineTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Dispute deadline time.' })
        .exactOptional(),
      postedTime: z.iso.datetime({ offset: true }).meta({ description: 'Dispute posted time.' }),
      rawResponse: z
        .string()
        .meta({ description: 'Dispute raw response from gateway.', readOnly: true })
        .exactOptional(),
      reasonCode: z
        .enum([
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
        ])
        .meta({ description: "The dispute's reason code." }),
      resolvedTime: ServerTimestampSchema.meta({
        description: 'Dispute resolved time.',
      }).exactOptional(),
      status: z
        .enum(['response-needed', 'under-review', 'forfeited', 'won', 'lost', 'unknown'])
        .meta({ description: "The dispute's status." }),
      transactionId: z.string().meta({ description: "The dispute's transaction ID." }),
      type: z
        .enum([
          'information-request',
          'first-chargeback',
          'second-chargeback',
          'arbitration',
          'fraud',
          'ethoca-alert',
          'verifi-alert',
        ])
        .meta({ description: "The dispute's type." }),
      updatedTime: ServerTimestampSchema.meta({
        description: 'Dispute updated time.',
      }).exactOptional(),
    }),
  )
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
