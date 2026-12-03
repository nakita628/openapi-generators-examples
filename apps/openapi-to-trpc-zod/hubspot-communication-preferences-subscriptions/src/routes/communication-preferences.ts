import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const communicationPreferencesRouter = t.router({
  getCommunicationPreferences202609Definitions: t.procedure
    .input(
      z.object({
        businessUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        includeTranslations: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ActionResponseWithResultsSubscriptionDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchRead: t.procedure
    .input(
      z.object({
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAll: t.procedure
    .input(
      z.object({
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        verbose: z
          .boolean()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAllRead: t.procedure
    .input(
      z.object({
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchWrite: t.procedure
    .input(BatchInputPublicStatusRequestSchema)
    .output(BatchResponsePublicStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationPreferences202609StatusesSubscriberIdString: t.procedure
    .input(
      z.object({
        subscriberIdString: z.string().meta({ examples: [null] }),
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ActionResponseWithResultsPublicStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesSubscriberIdString: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll: t.procedure
    .input(
      z.object({
        subscriberIdString: z.string().meta({ examples: [null] }),
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        verbose: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ActionResponseWithResultsPublicWideStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll: t.procedure
    .input(
      z.object({
        subscriberIdString: z.string().meta({ examples: [null] }),
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        verbose: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ActionResponseWithResultsPublicStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
