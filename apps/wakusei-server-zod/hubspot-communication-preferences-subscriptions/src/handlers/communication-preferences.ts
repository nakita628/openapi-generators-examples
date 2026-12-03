import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActionResponseWithResultsPublicStatusSchema,
  ActionResponseWithResultsPublicWideStatusSchema,
  ActionResponseWithResultsSubscriptionDefinitionSchema,
  BatchInputPublicStatusRequestSchema,
  BatchResponsePublicBulkOptOutFromAllResponseSchema,
  BatchResponsePublicStatusBulkResponseSchema,
  BatchResponsePublicStatusSchema,
  BatchResponsePublicWideStatusBulkResponseSchema,
} from '../components'

export const getCommunicationPreferences202609Definitions = os
  .route({
    method: 'GET',
    path: '/communication-preferences/2026-09/definitions',
    tags: ['Definitions'],
    summary: 'Retrieve all subscription status definitions',
    description: 'Get a list of subscription status definitions from the account.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      businessUnitId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      includeTranslations: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ActionResponseWithResultsSubscriptionDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationPreferences202609StatusesBatchRead = os
  .route({
    method: 'POST',
    path: '/communication-preferences/2026-09/statuses/batch/read',
    tags: ['Batch'],
    summary: 'Batch retrieve subscription statuses',
    description: 'Batch retrieve subscription statuses for a set of contacts.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channel: z.literal('EMAIL').meta({ examples: [null] }),
      businessUnitId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      inputs: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description: 'A list of strings representing the inputs for batch operations.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponsePublicStatusBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationPreferences202609StatusesBatchUnsubscribeAll = os
  .route({
    method: 'POST',
    path: '/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
    tags: ['Batch'],
    summary: 'Batch unsubscribe contacts from all subscriptions',
    description: 'Unsubscribe a set of contacts from all email subscriptions.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channel: z.literal('EMAIL').meta({ examples: [null] }),
      businessUnitId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      verbose: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
      inputs: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description: 'A list of strings representing the inputs for batch operations.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponsePublicBulkOptOutFromAllResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationPreferences202609StatusesBatchUnsubscribeAllRead = os
  .route({
    method: 'POST',
    path: '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
    tags: ['Batch'],
    summary: 'Batch retrieve contacts who have opted out of all communications',
    description: 'Checks whether a set of contacts have opted out of all communications.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      channel: z.literal('EMAIL').meta({ examples: [null] }),
      businessUnitId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      inputs: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description: 'A list of strings representing the inputs for batch operations.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponsePublicWideStatusBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationPreferences202609StatusesBatchWrite = os
  .route({
    method: 'POST',
    path: '/communication-preferences/2026-09/statuses/batch/write',
    tags: ['Batch'],
    summary: 'Batch update subscription status',
    description: 'Update the subscription status for a set of contacts.',
    successDescription: 'successful operation',
  })
  .input(BatchInputPublicStatusRequestSchema)
  .output(BatchResponsePublicStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationPreferences202609StatusesSubscriberIdString = os
  .route({
    method: 'GET',
    path: '/communication-preferences/2026-09/statuses/{subscriberIdString}',
    tags: ['Status'],
    summary: 'Get subscription preferences for a specific contact',
    description: "Retrieve a contact's current email subscription preferences.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      subscriberIdString: z.string().meta({ examples: [null] }),
      channel: z.literal('EMAIL').meta({ examples: [null] }),
      businessUnitId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ActionResponseWithResultsPublicStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationPreferences202609StatusesSubscriberIdString = os
  .route({
    method: 'POST',
    path: '/communication-preferences/2026-09/statuses/{subscriberIdString}',
    tags: ['Status'],
    summary: "Update a contact's subscription status",
    description: 'Set the subscription status of a specific contact.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      subscriberIdString: z.string().meta({ examples: [null] }),
      channel: z
        .literal('EMAIL')
        .meta({
          description:
            "The type of communication channel, with 'EMAIL' as the only supported option.",
          examples: [null],
        }),
      legalBasis: z
        .enum([
          'CONSENT_WITH_NOTICE',
          'LEGITIMATE_INTEREST_CLIENT',
          'LEGITIMATE_INTEREST_OTHER',
          'LEGITIMATE_INTEREST_PQL',
          'NON_GDPR',
          'PERFORMANCE_OF_CONTRACT',
          'PROCESS_AND_STORE',
        ])
        .meta({
          description:
            "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
          examples: [null],
        })
        .exactOptional(),
      legalBasisExplanation: z
        .string()
        .meta({
          description: 'An explanation for the legal basis used for communication.',
          examples: [null],
        })
        .exactOptional(),
      statusState: z
        .enum(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED'])
        .meta({
          description:
            "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
          examples: [null],
        }),
      subscriptionId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The unique identifier of the subscription to be updated.',
          examples: [null],
        }),
    }),
  )
  .output(ActionResponseWithResultsPublicStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll = os
  .route({
    method: 'GET',
    path: '/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
    tags: ['Status'],
    summary: "Retrieve a contact's unsubscribed status",
    description:
      'Check whether a contact has unsubscribed from all email subscriptions. If a contact has not opted out of all communications, the response `results` array will be empty.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      subscriberIdString: z.string().meta({ examples: [null] }),
      channel: z.literal('EMAIL').meta({ examples: [null] }),
      businessUnitId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      verbose: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ActionResponseWithResultsPublicWideStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll = os
  .route({
    method: 'POST',
    path: '/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
    tags: ['Definitions'],
    summary: 'Unsubscribe a contact from all subscriptions',
    description: 'Unsubscribe a contact from all email subscriptions.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      subscriberIdString: z.string().meta({ examples: [null] }),
      channel: z.literal('EMAIL').meta({ examples: [null] }),
      businessUnitId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      verbose: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(ActionResponseWithResultsPublicStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
