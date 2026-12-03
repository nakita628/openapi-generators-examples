import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CallForwardingSchema,
  CallRecordingSchema,
  CnamListingSchema,
  CsvDownloadSchema,
  MediaFeaturesSchema,
  PaginationMetaSchema,
  PhoneNumberDeletedDetailedSchema,
  PhoneNumberDetailedSchema,
  PhoneNumberWithMessagingSettingsSchema,
  PhoneNumberWithVoiceSettingsSchema,
  PhoneNumbersJobDeletePhoneNumbersRequestSchema,
  PhoneNumbersJobSchema,
  PhoneNumbersJobUpdateEmergencySettingsRequestSchema,
  PhoneNumbersJobUpdatePhoneNumbersRequestSchema,
} from '../components'

export const getPhoneNumbers = os
  .route({
    method: 'GET',
    path: '/phone_numbers',
    tags: ['Number Configurations'],
    summary: 'List phone numbers',
    successDescription: 'Successful response with a list of phone numbers.',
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
      'filter[tag]?': type('string'),
      'filter[phone_number]?': type('string'),
      'filter[status]?': type(
        "'purchase_pending' | 'purchase_failed' | 'port_pending' | 'active' | 'deleted' | 'port_failed' | 'emergency_only' | 'ported_out' | 'port_out_pending'",
      ),
      'filter[voice.connection_name][contains]?': type('string'),
      'filter[voice.connection_name][starts_with]?': type('string'),
      'filter[voice.connection_name][ends_with]?': type('string'),
      'filter[voice.connection_name][eq]?': type('string'),
      'filter[usage_payment_method]?': type("'pay-per-minute' | 'channel'"),
      'filter[billing_group_id]?': type('string'),
      'filter[emergency_address_id]?': type('string'),
      'filter[customer_reference]?': type('string'),
      'sort?': type("'purchased_at' | 'phone_number' | 'connection_name' | 'usage_payment_method'"),
    }),
  )
  .output(type({ 'data?': type(PhoneNumberDetailedSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersCsvDownloads = os
  .route({
    method: 'GET',
    path: '/phone_numbers/csv_downloads',
    tags: ['CSV Downloads'],
    summary: 'List CSV downloads',
    successDescription: 'Successful response with a list of CSV downloads.',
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
  .output(type({ 'data?': type(CsvDownloadSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumbersCsvDownloads = os
  .route({
    method: 'POST',
    path: '/phone_numbers/csv_downloads',
    tags: ['CSV Downloads'],
    summary: 'Create a CSV download',
    successDescription: 'Successful response with details about a CSV download.',
  })
  .output(type({ 'data?': type(CsvDownloadSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersCsvDownloadsId = os
  .route({
    method: 'GET',
    path: '/phone_numbers/csv_downloads/{id}',
    tags: ['CSV Downloads'],
    summary: 'Retrieve a CSV download',
    successDescription: 'Successful response with details about a CSV download.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': type(CsvDownloadSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersInboundChannels = os
  .route({
    method: 'GET',
    path: '/phone_numbers/inbound_channels',
    tags: ['Inbound Channels'],
    summary: 'Retrieve your inbound channels',
    description:
      'Returns the inbound channels for your account. Inbound channels allows you to use Channel Billing for calls to your Telnyx phone numbers. Please check the Telnyx Support Articles section for full information and examples of how to utilize Channel Billing.',
    successDescription: 'Inbound Channels Response',
  })
  .output(
    type({
      'data?': type({
        'channels?': type('number.integer').describe(
          'The current number of concurrent channels set for the account',
        ),
        'record_type?': type('string').describe('Identifies the type of the response'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneNumbersInboundChannels = os
  .route({
    method: 'PATCH',
    path: '/phone_numbers/inbound_channels',
    tags: ['Inbound Channels'],
    summary: 'Update inbound channels',
    description: 'Update the inbound channels for the account',
    successDescription: 'Expected Update response',
  })
  .input(
    type({
      channels: type('number.integer').describe(
        'The new number of concurrent channels for the account',
      ),
    }),
  )
  .output(
    type({
      'data?': type({
        'channels?': type('number.integer').describe('The number of channels set for the account'),
        'record_type?': type('string').describe('Identifies the type of the response'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersJobs = os
  .route({
    method: 'GET',
    path: '/phone_numbers/jobs',
    tags: ['Number Background Jobs'],
    summary: 'Lists the phone numbers jobs',
    successDescription: 'Successful response with a list of phone numbers background jobs.',
  })
  .input(
    type({
      'filter[type]?': type(
        "'update_emergency_settings' | 'delete_phone_numbers' | 'update_phone_numbers'",
      ).describe('Identifies the type of the background job.'),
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
      'sort?': type("'created_at'"),
    }),
  )
  .output(type({ 'data?': type(PhoneNumbersJobSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumbersJobsDeletePhoneNumbers = os
  .route({
    method: 'POST',
    path: '/phone_numbers/jobs/delete_phone_numbers',
    tags: ['Number Background Jobs'],
    summary: 'Delete a batch of numbers',
    description:
      'Creates a new background job to delete a batch of numbers. At most one thousand numbers can be updated per API call.',
    successStatus: 202,
    successDescription: 'Phone numbers job delete phone numbers requested.',
  })
  .input(PhoneNumbersJobDeletePhoneNumbersRequestSchema)
  .output(type({ 'data?': PhoneNumbersJobSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumbersJobsUpdateEmergencySettings = os
  .route({
    method: 'POST',
    path: '/phone_numbers/jobs/update_emergency_settings',
    tags: ['Number Background Jobs'],
    summary: 'Update the emergency settings from a batch of numbers',
    description:
      'Creates a background job to update the emergency settings of a collection of phone numbers. At most one thousand numbers can be updated per API call.',
    successStatus: 202,
    successDescription: 'Phone numbers enable emergency requested.',
  })
  .input(PhoneNumbersJobUpdateEmergencySettingsRequestSchema)
  .output(type({ 'data?': PhoneNumbersJobSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumbersJobsUpdatePhoneNumbers = os
  .route({
    method: 'POST',
    path: '/phone_numbers/jobs/update_phone_numbers',
    tags: ['Number Background Jobs'],
    summary: 'Update a batch of numbers',
    description:
      'Creates a new background job to update a batch of numbers. At most one thousand numbers can be updated per API call. At least one of the updateable fields must be submitted.',
    successStatus: 202,
    successDescription: 'Phone numbers job update phone numbers requested.',
  })
  .input(PhoneNumbersJobUpdatePhoneNumbersRequestSchema)
  .output(type({ 'data?': PhoneNumbersJobSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersJobsId = os
  .route({
    method: 'GET',
    path: '/phone_numbers/jobs/{id}',
    tags: ['Number Background Jobs'],
    summary: 'Retrieve a phone numbers job',
    successDescription: 'Phone numbers job details.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': PhoneNumbersJobSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersMessaging = os
  .route({
    method: 'GET',
    path: '/phone_numbers/messaging',
    tags: ['Number Configurations'],
    summary: 'List phone numbers with messaging settings',
    successDescription: 'Successful response with a list of phone numbers with messaging settings.',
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
  .output(
    type({
      'data?': type(PhoneNumberWithMessagingSettingsSchema).array(),
      'meta?': PaginationMetaSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersVoice = os
  .route({
    method: 'GET',
    path: '/phone_numbers/voice',
    tags: ['Number Configurations'],
    summary: 'List phone numbers with voice settings',
    successDescription: 'Successful response with a list of phone numbers with voice settings.',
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
      'filter[phone_number]?': type('string'),
      'filter[connection_name][contains]?': type('string'),
      'filter[customer_reference]?': type('string'),
      'filter[usage_payment_method]?': type("'pay-per-minute' | 'channel'"),
      'sort?': type("'purchased_at' | 'phone_number' | 'connection_name' | 'usage_payment_method'"),
    }),
  )
  .output(
    type({
      'data?': type(PhoneNumberWithVoiceSettingsSchema).array(),
      'meta?': PaginationMetaSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersId = os
  .route({
    method: 'GET',
    path: '/phone_numbers/{id}',
    tags: ['Number Configurations'],
    summary: 'Retrieve a phone number',
    successDescription: 'Successful response with details about a phone number.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': PhoneNumberDetailedSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneNumbersId = os
  .route({
    method: 'DELETE',
    path: '/phone_numbers/{id}',
    tags: ['Number Configurations'],
    summary: 'Delete a phone number',
    successDescription: 'Successful response with details about a phone number.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': PhoneNumberDeletedDetailedSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneNumbersId = os
  .route({
    method: 'PATCH',
    path: '/phone_numbers/{id}',
    tags: ['Number Configurations'],
    summary: 'Update a phone number',
    successDescription: 'Successful response with details about a phone number.',
  })
  .input(
    type({
      id: type('string'),
      'billing_group_id?': type('string').describe(
        'Identifies the billing group associated with the phone number.',
      ),
      'connection_id?': type('string').describe(
        'Identifies the connection associated with the phone number.',
      ),
      'customer_reference?': type('string').describe(
        'A customer reference string for customer look ups.',
      ),
      'external_pin?': type('string').describe(
        'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
      ),
      'number_level_routing?': type("'enabled' | 'disabled'").describe(
        'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
      ),
      'tags?': type('string[]').describe(
        'A list of user-assigned tags to help organize phone numbers.',
      ),
    }),
  )
  .output(type({ 'data?': PhoneNumberDetailedSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumbersIdActionsEnableEmergency = os
  .route({
    method: 'POST',
    path: '/phone_numbers/{id}/actions/enable_emergency',
    tags: ['Number Configurations'],
    summary: 'Enable emergency for a phone number',
    successDescription: 'Phone number emergency enabled.',
  })
  .input(
    type({
      id: type('string'),
      emergency_address_id: type('string').describe(
        'Identifies the address to be used with emergency services.',
      ),
      emergency_enabled: type('boolean').describe(
        'Indicates whether to enable emergency services on this number.',
      ),
    }),
  )
  .output(type({ 'data?': PhoneNumberWithVoiceSettingsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersIdMessaging = os
  .route({
    method: 'GET',
    path: '/phone_numbers/{id}/messaging',
    tags: ['Number Configurations'],
    summary: 'Retrieve a phone number with messaging settings',
    successDescription:
      'Successful response with details about a phone number including voice settings.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': PhoneNumberWithMessagingSettingsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneNumbersIdMessaging = os
  .route({
    method: 'PATCH',
    path: '/phone_numbers/{id}/messaging',
    tags: ['Number Configurations'],
    summary: 'Update a phone number with messaging settings',
    successDescription:
      'Successful response with details about a phone number including voice settings.',
  })
  .input(
    type({
      id: type('string'),
      'messaging_product?': type('string').describe(
        'The requested messaging product the number should be on',
      ),
      'messaging_profile_id?': type('string').describe(
        'Unique identifier for a messaging profile.',
      ),
    }),
  )
  .output(type({ 'data?': PhoneNumberWithMessagingSettingsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersIdVoice = os
  .route({
    method: 'GET',
    path: '/phone_numbers/{id}/voice',
    tags: ['Number Configurations'],
    summary: 'Retrieve a phone number with voice settings',
    successDescription:
      'Successful response with details about a phone number including voice settings.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': PhoneNumberWithVoiceSettingsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPhoneNumbersIdVoice = os
  .route({
    method: 'PATCH',
    path: '/phone_numbers/{id}/voice',
    tags: ['Number Configurations'],
    summary: 'Update a phone number with voice settings',
    successDescription:
      'Successful response with details about a phone number including voice settings.',
  })
  .input(
    type({
      id: type('string'),
      'call_forwarding?': CallForwardingSchema,
      'call_recording?': CallRecordingSchema,
      'cnam_listing?': CnamListingSchema,
      'media_features?': MediaFeaturesSchema,
      'tech_prefix_enabled?': type('boolean').describe(
        'Controls whether a tech prefix is enabled for this phone number.',
      ),
      'translated_number?': type('string').describe(
        'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
      ),
      'usage_payment_method?': type("'pay-per-minute' | 'channel'").describe(
        'Controls whether a number is billed per minute or uses your concurrent channels.',
      ),
    }),
  )
  .output(type({ 'data?': PhoneNumberWithVoiceSettingsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
