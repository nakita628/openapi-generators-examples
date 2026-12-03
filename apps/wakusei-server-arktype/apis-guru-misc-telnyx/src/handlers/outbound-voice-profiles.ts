import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[name][contains]?': type('string'),
      'sort?': type(
        "'enabled' | '-enabled' | 'created_at' | '-created_at' | 'name' | '-name' | 'service_plan' | '-service_plan' | 'traffic_type' | '-traffic_type' | 'usage_payment_method' | '-usage_payment_method'",
      ),
    }),
  )
  .output(
    type({ 'data?': type(OutboundVoiceProfileSchema).array(), 'meta?': PaginationMetaSchema }),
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
  .output(type({ 'data?': OutboundVoiceProfileSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': OutboundVoiceProfileSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': OutboundVoiceProfileSchema }))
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
    type({
      id: type('string'),
      'billing_group_id?': type('string.uuid | null').describe(
        'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
      ),
      'call_recording?': OutboundCallRecordingSchema,
      'concurrent_call_limit?': type('number.integer | null').describe(
        'Must be no more than your global concurrent call limit. Null means no limit.',
      ),
      'daily_spend_limit?': type('string').describe(
        'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
      ),
      'daily_spend_limit_enabled?': type('boolean').describe(
        'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
      ),
      'enabled?': type('boolean').describe(
        'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
      ),
      'max_destination_rate?': type('number').describe(
        'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .describe('A user-supplied name to help with organization.'),
      'service_plan?': ServicePlanSchema,
      'tags?': type('string[]'),
      'traffic_type?': TrafficTypeSchema,
      'usage_payment_method?': UsagePaymentMethodSchema,
      'whitelisted_destinations?': type('string[]').describe(
        'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
      ),
    }),
  )
  .output(type({ 'data?': OutboundVoiceProfileSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
