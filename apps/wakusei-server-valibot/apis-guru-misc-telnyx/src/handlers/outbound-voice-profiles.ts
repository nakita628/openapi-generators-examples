import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateOutboundVoiceProfileRequestSchema,
  OutboundCallRecordingSchema,
  OutboundVoiceProfileSchema,
  PaginationMetaSchema,
  ServicePlanSchema,
  TrafficTypeSchema,
  UsagePaymentMethodSchema,
} from '../components'

export const getOutboundVoiceProfiles = os
  .route({
    method: 'GET',
    path: '/outbound_voice_profiles',
    tags: ['Outbound Voice Profiles'],
    summary: 'Get all outbound voice profiles',
    description:
      'Get all outbound voice profiles belonging to the user that match the given filters.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[name][contains]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['office-profile'] })),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist([
              'enabled',
              '-enabled',
              'created_at',
              '-created_at',
              'name',
              '-name',
              'service_plan',
              '-service_plan',
              'traffic_type',
              '-traffic_type',
              'usage_payment_method',
              '-usage_payment_method',
            ]),
            '-created_at',
          ),
          v.metadata({ examples: ['name'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(OutboundVoiceProfileSchema), meta: PaginationMetaSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOutboundVoiceProfiles = os
  .route({
    method: 'POST',
    path: '/outbound_voice_profiles',
    tags: ['Outbound Voice Profiles'],
    summary: 'Create an outbound voice profile',
    description: 'Create an outbound voice profile.',
    successDescription: 'Successful response',
  })
  .input(CreateOutboundVoiceProfileRequestSchema)
  .output(v.partial(v.object({ data: OutboundVoiceProfileSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutboundVoiceProfilesId = os
  .route({
    method: 'GET',
    path: '/outbound_voice_profiles/{id}',
    tags: ['Outbound Voice Profiles'],
    summary: 'Retrieve an outbound voice profile',
    description: 'Retrieves the details of an existing outbound voice profile.',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: OutboundVoiceProfileSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOutboundVoiceProfilesId = os
  .route({
    method: 'DELETE',
    path: '/outbound_voice_profiles/{id}',
    tags: ['Outbound Voice Profiles'],
    summary: 'Delete an outbound voice profile',
    description: 'Deletes an existing outbound voice profile.',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: OutboundVoiceProfileSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOutboundVoiceProfilesId = os
  .route({
    method: 'PATCH',
    path: '/outbound_voice_profiles/{id}',
    tags: ['Outbound Voice Profiles'],
    summary: 'Updates an existing outbound voice profile.',
    description: 'Updates an existing outbound voice profile.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
      billing_group_id: v.optional(
        v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            null,
          ),
          v.description(
            'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      ),
      call_recording: v.optional(OutboundCallRecordingSchema),
      concurrent_call_limit: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Must be no more than your global concurrent call limit. Null means no limit.',
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      daily_spend_limit: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
          ),
          v.metadata({ examples: ['100.00'] }),
        ),
      ),
      daily_spend_limit_enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      max_destination_rate: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
          ),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3)),
        v.description('A user-supplied name to help with organization.'),
        v.metadata({ examples: ['office'] }),
      ),
      service_plan: v.optional(ServicePlanSchema),
      tags: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: [['office-profile']] }))),
      traffic_type: v.optional(TrafficTypeSchema),
      usage_payment_method: v.optional(UsagePaymentMethodSchema),
      whitelisted_destinations: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), ['US', 'CA']),
          v.description(
            'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
          ),
          v.metadata({ examples: [['US', 'BR', 'AU']] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: OutboundVoiceProfileSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
