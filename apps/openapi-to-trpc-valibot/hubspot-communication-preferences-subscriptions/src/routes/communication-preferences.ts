import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          businessUnitId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
          includeTranslations: v.pipe(v.boolean(), v.metadata({ examples: [null] })),
        }),
      ),
    )
    .output(ActionResponseWithResultsSubscriptionDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchRead: t.procedure
    .input(
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('A list of strings representing the inputs for batch operations.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePublicStatusBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAll: t.procedure
    .input(
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        verbose: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('A list of strings representing the inputs for batch operations.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePublicBulkOptOutFromAllResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAllRead: t.procedure
    .input(
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('A list of strings representing the inputs for batch operations.'),
          v.metadata({ examples: [null] }),
        ),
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
      v.object({
        subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })),
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ActionResponseWithResultsPublicStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesSubscriberIdString: t.procedure
    .input(
      v.object({
        subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })),
        channel: v.pipe(
          v.literal('EMAIL'),
          v.description(
            "The type of communication channel, with 'EMAIL' as the only supported option.",
          ),
          v.metadata({ examples: [null] }),
        ),
        legalBasis: v.optional(
          v.pipe(
            v.picklist([
              'CONSENT_WITH_NOTICE',
              'LEGITIMATE_INTEREST_CLIENT',
              'LEGITIMATE_INTEREST_OTHER',
              'LEGITIMATE_INTEREST_PQL',
              'NON_GDPR',
              'PERFORMANCE_OF_CONTRACT',
              'PROCESS_AND_STORE',
            ]),
            v.description(
              "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        legalBasisExplanation: v.optional(
          v.pipe(
            v.string(),
            v.description('An explanation for the legal basis used for communication.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        statusState: v.pipe(
          v.picklist(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED']),
          v.description(
            "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        subscriptionId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The unique identifier of the subscription to be updated.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ActionResponseWithResultsPublicStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll: t.procedure
    .input(
      v.object({
        subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })),
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        verbose: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
      }),
    )
    .output(ActionResponseWithResultsPublicWideStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll: t.procedure
    .input(
      v.object({
        subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })),
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        verbose: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
      }),
    )
    .output(ActionResponseWithResultsPublicStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
