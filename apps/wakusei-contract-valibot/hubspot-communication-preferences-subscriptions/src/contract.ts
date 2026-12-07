import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getCommunicationPreferences202609Definitions: oc
    .route({
      method: 'GET',
      path: '/communication-preferences/2026-09/definitions',
      tags: ['Definitions'],
      summary: 'Retrieve all subscription status definitions',
      description: 'Get a list of subscription status definitions from the account.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        includeTranslations: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ActionResponseWithResultsSubscriptionDefinitionSchema),
  postCommunicationPreferences202609StatusesBatchRead: oc
    .route({
      method: 'POST',
      path: '/communication-preferences/2026-09/statuses/batch/read',
      tags: ['Batch'],
      summary: 'Batch retrieve subscription statuses',
      description: 'Batch retrieve subscription statuses for a set of contacts.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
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
    .output(BatchResponsePublicStatusBulkResponseSchema),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAll: oc
    .route({
      method: 'POST',
      path: '/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
      tags: ['Batch'],
      summary: 'Batch unsubscribe contacts from all subscriptions',
      description: 'Unsubscribe a set of contacts from all email subscriptions.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        verbose: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean', examples: [null] }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ examples: [null], default: false }),
          ),
        ),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('A list of strings representing the inputs for batch operations.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePublicBulkOptOutFromAllResponseSchema),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAllRead: oc
    .route({
      method: 'POST',
      path: '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
      tags: ['Batch'],
      summary: 'Batch retrieve contacts who have opted out of all communications',
      description: 'Checks whether a set of contacts have opted out of all communications.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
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
    .output(BatchResponsePublicWideStatusBulkResponseSchema),
  postCommunicationPreferences202609StatusesBatchWrite: oc
    .route({
      method: 'POST',
      path: '/communication-preferences/2026-09/statuses/batch/write',
      tags: ['Batch'],
      summary: 'Batch update subscription status',
      description: 'Update the subscription status for a set of contacts.',
      successDescription: 'successful operation',
    })
    .input(BatchInputPublicStatusRequestSchema)
    .output(BatchResponsePublicStatusSchema),
  getCommunicationPreferences202609StatusesSubscriberIdString: oc
    .route({
      method: 'GET',
      path: '/communication-preferences/2026-09/statuses/{subscriberIdString}',
      tags: ['Status'],
      summary: 'Get subscription preferences for a specific contact',
      description: "Retrieve a contact's current email subscription preferences.",
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })),
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ActionResponseWithResultsPublicStatusSchema),
  postCommunicationPreferences202609StatusesSubscriberIdString: oc
    .route({
      method: 'POST',
      path: '/communication-preferences/2026-09/statuses/{subscriberIdString}',
      tags: ['Status'],
      summary: "Update a contact's subscription status",
      description: 'Set the subscription status of a specific contact.',
      successDescription: 'successful operation',
    })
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
    .output(ActionResponseWithResultsPublicStatusSchema),
  getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll: oc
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
      v.object({
        subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })),
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        verbose: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean', examples: [null] }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ examples: [null], default: false }),
          ),
        ),
      }),
    )
    .output(ActionResponseWithResultsPublicWideStatusSchema),
  postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll: oc
    .route({
      method: 'POST',
      path: '/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
      tags: ['Definitions'],
      summary: 'Unsubscribe a contact from all subscriptions',
      description: 'Unsubscribe a contact from all email subscriptions.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        subscriberIdString: v.pipe(v.string(), v.metadata({ examples: [null] })),
        channel: v.pipe(v.literal('EMAIL'), v.metadata({ examples: [null] })),
        businessUnitId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        verbose: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean', examples: [null] }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ examples: [null], default: false }),
          ),
        ),
      }),
    )
    .output(ActionResponseWithResultsPublicStatusSchema),
}
