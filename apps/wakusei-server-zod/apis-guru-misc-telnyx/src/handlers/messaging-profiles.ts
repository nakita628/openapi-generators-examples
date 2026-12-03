import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateMessagingProfileRequestSchema,
  MessagingProfileDetailedMetricsSchema,
  MessagingProfileSchema,
  NumberPoolSettingsSchema,
  PaginationMetaSchema,
  PhoneNumberWithMessagingSettingsSchema,
  ShortCodeSchema,
  UrlShortenerSettingsSchema,
} from '../components'

export const getMessagingProfiles = os
  .route({
    method: 'GET',
    path: '/messaging_profiles',
    tags: ['Messaging Profiles'],
    summary: 'List messaging profiles',
    successDescription: 'Successful response with a list of messaging profiles.',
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
    }),
  )
  .output(
    z.object({
      data: z.array(MessagingProfileSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingProfiles = os
  .route({
    method: 'POST',
    path: '/messaging_profiles',
    tags: ['Messaging Profiles'],
    summary: 'Create a messaging profile',
    successDescription: 'Successful response with details about a messaging profile.',
  })
  .input(CreateMessagingProfileRequestSchema)
  .output(z.object({ data: MessagingProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingProfilesId = os
  .route({
    method: 'GET',
    path: '/messaging_profiles/{id}',
    tags: ['Messaging Profiles'],
    summary: 'Retrieve a messaging profile',
    successDescription: 'Successful response with details about a messaging profile.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: MessagingProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagingProfilesId = os
  .route({
    method: 'DELETE',
    path: '/messaging_profiles/{id}',
    tags: ['Messaging Profiles'],
    summary: 'Delete a messaging profile',
    successDescription: 'Successful response with details about a messaging profile.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: MessagingProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagingProfilesId = os
  .route({
    method: 'PATCH',
    path: '/messaging_profiles/{id}',
    tags: ['Messaging Profiles'],
    summary: 'Update a messaging profile',
    successDescription: 'Successful response with details about a messaging profile.',
  })
  .input(
    z.object({
      id: z.uuid(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'ISO 8601 formatted date indicating when the resource was created.',
          readOnly: true,
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Specifies whether the messaging profile is enabled or not.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'A user friendly name for the messaging profile.' })
        .exactOptional(),
      number_pool_settings: NumberPoolSettingsSchema.exactOptional(),
      record_type: z
        .literal('messaging_profile')
        .meta({ description: 'Identifies the type of the resource.', readOnly: true })
        .exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'ISO 8601 formatted date indicating when the resource was updated.',
          readOnly: true,
        })
        .exactOptional(),
      url_shortener_settings: UrlShortenerSettingsSchema.exactOptional(),
      v1_secret: z
        .string()
        .meta({ description: 'Secret used to authenticate with v1 endpoints.' })
        .exactOptional(),
      webhook_api_version: z
        .enum(['1', '2', '2010-04-01'])
        .meta({
          description:
            'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
        })
        .exactOptional(),
      webhook_failover_url: z
        .url()
        .nullable()
        .meta({
          description:
            'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
        })
        .exactOptional(),
      webhook_url: z
        .url()
        .nullable()
        .meta({
          description: 'The URL where webhooks related to this messaging profile will be sent.',
        })
        .exactOptional(),
      whitelisted_destinations: z
        .array(
          z
            .string()
            .regex(/^[A-Z]{2}$/)
            .meta({ description: 'ISO 3166-1 alpha-2 country code.' }),
        )
        .nullable()
        .meta({
          description:
            'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: MessagingProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingProfilesIdMetrics = os
  .route({
    method: 'GET',
    path: '/messaging_profiles/{id}/metrics',
    tags: ['Messaging Profiles'],
    summary: 'Retrieve messaging profile metrics',
    successDescription: "Successful response with details about a messaging profile's metrics.",
  })
  .input(
    z.object({
      id: z.uuid(),
      time_frame: z.enum(['1h', '3h', '24h', '3d', '7d', '30d']).default('24h').exactOptional(),
    }),
  )
  .output(z.object({ data: MessagingProfileDetailedMetricsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingProfilesIdPhoneNumbers = os
  .route({
    method: 'GET',
    path: '/messaging_profiles/{id}/phone_numbers',
    tags: ['Messaging Profiles'],
    summary: 'List phone numbers associated with a messaging profile',
    successDescription: 'Successful response with a list of messaging profile phone numbers.',
  })
  .input(
    z.object({
      id: z.uuid(),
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
    }),
  )
  .output(
    z.object({
      data: z.array(PhoneNumberWithMessagingSettingsSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingProfilesIdShortCodes = os
  .route({
    method: 'GET',
    path: '/messaging_profiles/{id}/short_codes',
    tags: ['Messaging Profiles'],
    summary: 'List short codes associated with a messaging profile',
    successDescription: 'Successful response with a list of messaging profile short codes.',
  })
  .input(
    z.object({
      id: z.uuid(),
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
    }),
  )
  .output(
    z.object({
      data: z.array(ShortCodeSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
