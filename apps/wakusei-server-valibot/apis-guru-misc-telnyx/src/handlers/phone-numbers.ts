import { os } from '@orpc/server'
import * as v from 'valibot'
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
      'filter[tag]': v.optional(v.string()),
      'filter[phone_number]': v.optional(v.string()),
      'filter[status]': v.optional(
        v.pipe(
          v.picklist([
            'purchase_pending',
            'purchase_failed',
            'port_pending',
            'active',
            'deleted',
            'port_failed',
            'emergency_only',
            'ported_out',
            'port_out_pending',
          ]),
          v.metadata({ examples: ['active'] }),
        ),
      ),
      'filter[voice.connection_name][contains]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['test'] })),
      ),
      'filter[voice.connection_name][starts_with]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['test'] })),
      ),
      'filter[voice.connection_name][ends_with]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['test'] })),
      ),
      'filter[voice.connection_name][eq]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['test'] })),
      ),
      'filter[usage_payment_method]': v.optional(
        v.pipe(v.picklist(['pay-per-minute', 'channel']), v.metadata({ examples: ['channel'] })),
      ),
      'filter[billing_group_id]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['62e4bf2e-c278-4282-b524-488d9c9c43b2'] })),
      ),
      'filter[emergency_address_id]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['9102160989215728032'] })),
      ),
      'filter[customer_reference]': v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.picklist(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method']),
          v.metadata({ examples: ['connection_name'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(PhoneNumberDetailedSchema), meta: PaginationMetaSchema })),
  )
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
    }),
  )
  .output(v.partial(v.object({ data: v.array(CsvDownloadSchema), meta: PaginationMetaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumbersCsvDownloads = os
  .route({
    method: 'POST',
    path: '/phone_numbers/csv_downloads',
    tags: ['CSV Downloads'],
    summary: 'Create a CSV download',
    successDescription: 'Successful response with details about a CSV download.',
  })
  .output(v.partial(v.object({ data: v.array(CsvDownloadSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersCsvDownloadsId = os
  .route({
    method: 'GET',
    path: '/phone_numbers/csv_downloads/{id}',
    tags: ['CSV Downloads'],
    summary: 'Retrieve a CSV download',
    successDescription: 'Successful response with details about a CSV download.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: v.array(CsvDownloadSchema) })))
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
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            channels: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The current number of concurrent channels set for the account'),
              v.metadata({ examples: [7] }),
            ),
            record_type: v.pipe(
              v.string(),
              v.description('Identifies the type of the response'),
              v.metadata({ examples: ['inbound_channels'] }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      channels: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The new number of concurrent channels for the account'),
        v.metadata({ examples: [7] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            channels: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of channels set for the account'),
              v.metadata({ examples: [7] }),
            ),
            record_type: v.pipe(
              v.string(),
              v.description('Identifies the type of the response'),
              v.metadata({ examples: ['inbound_channels'] }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      'filter[type]': v.optional(
        v.pipe(
          v.picklist(['update_emergency_settings', 'delete_phone_numbers', 'update_phone_numbers']),
          v.description('Identifies the type of the background job.'),
          v.metadata({ examples: ['update_emergency_settings'] }),
        ),
      ),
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
      sort: v.optional(v.pipe(v.literal('created_at'), v.metadata({ examples: ['created_at'] }))),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PhoneNumbersJobSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: PhoneNumbersJobSchema })))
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
  .output(v.partial(v.object({ data: PhoneNumbersJobSchema })))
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
  .output(v.partial(v.object({ data: PhoneNumbersJobSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersJobsId = os
  .route({
    method: 'GET',
    path: '/phone_numbers/jobs/{id}',
    tags: ['Number Background Jobs'],
    summary: 'Retrieve a phone numbers job',
    successDescription: 'Phone numbers job details.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: PhoneNumbersJobSchema })))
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
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(PhoneNumberWithMessagingSettingsSchema),
        meta: PaginationMetaSchema,
      }),
    ),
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
      'filter[phone_number]': v.optional(v.string()),
      'filter[connection_name][contains]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['test'] })),
      ),
      'filter[customer_reference]': v.optional(v.string()),
      'filter[usage_payment_method]': v.optional(
        v.pipe(v.picklist(['pay-per-minute', 'channel']), v.metadata({ examples: ['channel'] })),
      ),
      sort: v.optional(
        v.pipe(
          v.picklist(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method']),
          v.metadata({ examples: ['connection_name'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(PhoneNumberWithVoiceSettingsSchema), meta: PaginationMetaSchema }),
    ),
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
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: PhoneNumberDetailedSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneNumbersId = os
  .route({
    method: 'DELETE',
    path: '/phone_numbers/{id}',
    tags: ['Number Configurations'],
    summary: 'Delete a phone number',
    successDescription: 'Successful response with details about a phone number.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: PhoneNumberDeletedDetailedSchema })))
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
      billing_group_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Identifies the billing group associated with the phone number.'),
        ),
      ),
      connection_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Identifies the connection associated with the phone number.'),
        ),
      ),
      customer_reference: v.optional(
        v.pipe(
          v.string(),
          v.description('A customer reference string for customer look ups.'),
          v.metadata({ examples: ['MY REF 001'] }),
        ),
      ),
      external_pin: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
          ),
        ),
      ),
      number_level_routing: v.optional(
        v.pipe(
          v.optional(v.picklist(['enabled', 'disabled']), 'enabled'),
          v.description(
            'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of user-assigned tags to help organize phone numbers.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PhoneNumberDetailedSchema })))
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
      emergency_address_id: v.pipe(
        v.string(),
        v.description('Identifies the address to be used with emergency services.'),
      ),
      emergency_enabled: v.pipe(
        v.boolean(),
        v.description('Indicates whether to enable emergency services on this number.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: PhoneNumberWithMessagingSettingsSchema })))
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
    v.object({
      id: v.string(),
      messaging_product: v.optional(
        v.pipe(
          v.string(),
          v.description('The requested messaging product the number should be on'),
          v.metadata({ examples: ['P2P'] }),
        ),
      ),
      messaging_profile_id: v.optional(
        v.pipe(v.string(), v.description('Unique identifier for a messaging profile.')),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PhoneNumberWithMessagingSettingsSchema })))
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
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema })))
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
      call_forwarding: v.optional(CallForwardingSchema),
      call_recording: v.optional(CallRecordingSchema),
      cnam_listing: v.optional(CnamListingSchema),
      media_features: v.optional(MediaFeaturesSchema),
      tech_prefix_enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Controls whether a tech prefix is enabled for this phone number.'),
        ),
      ),
      translated_number: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
          ),
        ),
      ),
      usage_payment_method: v.optional(
        v.pipe(
          v.optional(v.picklist(['pay-per-minute', 'channel']), 'pay-per-minute'),
          v.description(
            'Controls whether a number is billed per minute or uses your concurrent channels.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
