import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[name][contains]': z
        .string()
        .meta({ examples: ['office-profile'] })
        .exactOptional(),
      sort: z
        .enum([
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
        ])
        .default('-created_at')
        .meta({ examples: ['name'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(OutboundVoiceProfileSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
  .output(z.object({ data: OutboundVoiceProfileSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: OutboundVoiceProfileSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: OutboundVoiceProfileSchema.exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['1293384261075731499'] }),
      billing_group_id: z
        .uuid()
        .nullable()
        .default(null)
        .meta({
          description:
            'The ID of the billing group associated with the outbound proflile. Defaults to null (for no group assigned).',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        })
        .exactOptional(),
      call_recording: OutboundCallRecordingSchema.exactOptional(),
      concurrent_call_limit: z
        .int()
        .nullable()
        .meta({
          description:
            'Must be no more than your global concurrent call limit. Null means no limit.',
          examples: [10],
        })
        .exactOptional(),
      daily_spend_limit: z
        .string()
        .meta({
          description:
            'The maximum amount of usage charges, in USD, you want Telnyx to allow on this outbound voice profile in a day before disallowing new calls.',
          examples: ['100.00'],
        })
        .exactOptional(),
      daily_spend_limit_enabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Specifies whether to enforce the daily_spend_limit on this outbound voice profile.',
          examples: [true],
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Specifies whether the outbound voice profile can be used. Disabled profiles will result in outbound calls being blocked for the associated Connections.',
          examples: [true],
        })
        .exactOptional(),
      max_destination_rate: z
        .number()
        .meta({
          description:
            'Maximum rate (price per minute) for a Destination to be allowed when making outbound calls.',
        })
        .exactOptional(),
      name: z
        .string()
        .min(3)
        .meta({
          description: 'A user-supplied name to help with organization.',
          examples: ['office'],
        }),
      service_plan: ServicePlanSchema.exactOptional(),
      tags: z
        .array(z.string())
        .meta({ examples: [['office-profile']] })
        .exactOptional(),
      traffic_type: TrafficTypeSchema.exactOptional(),
      usage_payment_method: UsagePaymentMethodSchema.exactOptional(),
      whitelisted_destinations: z
        .array(z.string())
        .default(['US', 'CA'])
        .meta({
          description:
            'The list of destinations you want to be able to call using this outbound voice profile formatted in alpha2.',
          examples: [['US', 'BR', 'AU']],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: OutboundVoiceProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
