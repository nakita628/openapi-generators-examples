import { os } from '@orpc/server'
import { type } from 'arktype'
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
    }),
  )
  .output(type({ 'data?': type(MessagingProfileSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': MessagingProfileSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingProfilesId = os
  .route({
    method: 'GET',
    path: '/messaging_profiles/{id}',
    tags: ['Messaging Profiles'],
    summary: 'Retrieve a messaging profile',
    successDescription: 'Successful response with details about a messaging profile.',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': MessagingProfileSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagingProfilesId = os
  .route({
    method: 'DELETE',
    path: '/messaging_profiles/{id}',
    tags: ['Messaging Profiles'],
    summary: 'Delete a messaging profile',
    successDescription: 'Successful response with details about a messaging profile.',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': MessagingProfileSchema }))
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
    type({
      id: type('string.uuid'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO 8601 formatted date indicating when the resource was created.'),
      'enabled?': type('boolean').describe(
        'Specifies whether the messaging profile is enabled or not.',
      ),
      'name?': type('string').describe('A user friendly name for the messaging profile.'),
      'number_pool_settings?': NumberPoolSettingsSchema,
      'record_type?': type("'messaging_profile'").describe('Identifies the type of the resource.'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
      'url_shortener_settings?': UrlShortenerSettingsSchema,
      'v1_secret?': type('string').describe('Secret used to authenticate with v1 endpoints.'),
      'webhook_api_version?': type("'1' | '2' | '2010-04-01'").describe(
        'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
      ),
      'webhook_failover_url?': type('string.url | null').describe(
        'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
      ),
      'webhook_url?': type('string.url | null').describe(
        'The URL where webhooks related to this messaging profile will be sent.',
      ),
      'whitelisted_destinations?': type(
        type(
          type('string')
            .and(/^[A-Z]{2}$/)
            .describe('ISO 3166-1 alpha-2 country code.'),
        ).array(),
      )
        .or('null')
        .describe(
          'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
        ),
    }),
  )
  .output(type({ 'data?': MessagingProfileSchema }))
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
    type({
      id: type('string.uuid'),
      'time_frame?': type("'1h' | '3h' | '24h' | '3d' | '7d' | '30d'"),
    }),
  )
  .output(type({ 'data?': MessagingProfileDetailedMetricsSchema }))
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
    type({
      id: type('string.uuid'),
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
    }),
  )
  .output(
    type({
      'data?': type(PhoneNumberWithMessagingSettingsSchema).array(),
      'meta?': PaginationMetaSchema,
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
    type({
      id: type('string.uuid'),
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
    }),
  )
  .output(type({ 'data?': type(ShortCodeSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
