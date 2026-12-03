import { os } from '@orpc/server'
import * as z from 'zod'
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
      'filter[tag]': z.string().exactOptional(),
      'filter[phone_number]': z.string().exactOptional(),
      'filter[status]': z
        .enum([
          'purchase_pending',
          'purchase_failed',
          'port_pending',
          'active',
          'deleted',
          'port_failed',
          'emergency_only',
          'ported_out',
          'port_out_pending',
        ])
        .meta({ examples: ['active'] })
        .exactOptional(),
      'filter[voice.connection_name][contains]': z
        .string()
        .meta({ examples: ['test'] })
        .exactOptional(),
      'filter[voice.connection_name][starts_with]': z
        .string()
        .meta({ examples: ['test'] })
        .exactOptional(),
      'filter[voice.connection_name][ends_with]': z
        .string()
        .meta({ examples: ['test'] })
        .exactOptional(),
      'filter[voice.connection_name][eq]': z
        .string()
        .meta({ examples: ['test'] })
        .exactOptional(),
      'filter[usage_payment_method]': z
        .enum(['pay-per-minute', 'channel'])
        .meta({ examples: ['channel'] })
        .exactOptional(),
      'filter[billing_group_id]': z
        .string()
        .meta({ examples: ['62e4bf2e-c278-4282-b524-488d9c9c43b2'] })
        .exactOptional(),
      'filter[emergency_address_id]': z
        .string()
        .meta({ examples: ['9102160989215728032'] })
        .exactOptional(),
      'filter[customer_reference]': z.string().exactOptional(),
      sort: z
        .enum(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method'])
        .meta({ examples: ['connection_name'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PhoneNumberDetailedSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
      data: z.array(CsvDownloadSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumbersCsvDownloads = os
  .route({
    method: 'POST',
    path: '/phone_numbers/csv_downloads',
    tags: ['CSV Downloads'],
    summary: 'Create a CSV download',
    successDescription: 'Successful response with details about a CSV download.',
  })
  .output(z.object({ data: z.array(CsvDownloadSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersCsvDownloadsId = os
  .route({
    method: 'GET',
    path: '/phone_numbers/csv_downloads/{id}',
    tags: ['CSV Downloads'],
    summary: 'Retrieve a CSV download',
    successDescription: 'Successful response with details about a CSV download.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: z.array(CsvDownloadSchema).exactOptional() }))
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
    z.object({
      data: z
        .object({
          channels: z
            .int()
            .meta({
              description: 'The current number of concurrent channels set for the account',
              examples: [7],
            })
            .exactOptional(),
          record_type: z
            .string()
            .meta({
              description: 'Identifies the type of the response',
              examples: ['inbound_channels'],
            })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      channels: z
        .int()
        .meta({
          description: 'The new number of concurrent channels for the account',
          examples: [7],
        }),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          channels: z
            .int()
            .meta({ description: 'The number of channels set for the account', examples: [7] })
            .exactOptional(),
          record_type: z
            .string()
            .meta({
              description: 'Identifies the type of the response',
              examples: ['inbound_channels'],
            })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      'filter[type]': z
        .enum(['update_emergency_settings', 'delete_phone_numbers', 'update_phone_numbers'])
        .meta({
          description: 'Identifies the type of the background job.',
          examples: ['update_emergency_settings'],
        })
        .exactOptional(),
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
      sort: z
        .literal('created_at')
        .meta({ examples: ['created_at'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PhoneNumbersJobSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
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
  .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() }))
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
  .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() }))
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
  .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbersJobsId = os
  .route({
    method: 'GET',
    path: '/phone_numbers/jobs/{id}',
    tags: ['Number Background Jobs'],
    summary: 'Retrieve a phone numbers job',
    successDescription: 'Phone numbers job details.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() }))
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
      data: z.array(PhoneNumberWithMessagingSettingsSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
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
      'filter[phone_number]': z.string().exactOptional(),
      'filter[connection_name][contains]': z
        .string()
        .meta({ examples: ['test'] })
        .exactOptional(),
      'filter[customer_reference]': z.string().exactOptional(),
      'filter[usage_payment_method]': z
        .enum(['pay-per-minute', 'channel'])
        .meta({ examples: ['channel'] })
        .exactOptional(),
      sort: z
        .enum(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method'])
        .meta({ examples: ['connection_name'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PhoneNumberWithVoiceSettingsSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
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
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: PhoneNumberDetailedSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneNumbersId = os
  .route({
    method: 'DELETE',
    path: '/phone_numbers/{id}',
    tags: ['Number Configurations'],
    summary: 'Delete a phone number',
    successDescription: 'Successful response with details about a phone number.',
  })
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: PhoneNumberDeletedDetailedSchema.exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['1293384261075731499'] }),
      billing_group_id: z
        .string()
        .meta({ description: 'Identifies the billing group associated with the phone number.' })
        .exactOptional(),
      connection_id: z
        .string()
        .meta({ description: 'Identifies the connection associated with the phone number.' })
        .exactOptional(),
      customer_reference: z
        .string()
        .meta({
          description: 'A customer reference string for customer look ups.',
          examples: ['MY REF 001'],
        })
        .exactOptional(),
      external_pin: z
        .string()
        .meta({
          description:
            'If someone attempts to port your phone number away from Telnyx and your phone number has an external PIN set, we will attempt to verify that you provided the correct external PIN to the winning carrier. Note that not all carriers cooperate with this security mechanism.',
        })
        .exactOptional(),
      number_level_routing: z
        .enum(['enabled', 'disabled'])
        .default('enabled')
        .meta({
          description:
            'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
        })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({ description: 'A list of user-assigned tags to help organize phone numbers.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PhoneNumberDetailedSchema.exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['1293384261075731499'] }),
      emergency_address_id: z
        .string()
        .meta({ description: 'Identifies the address to be used with emergency services.' }),
      emergency_enabled: z
        .boolean()
        .meta({ description: 'Indicates whether to enable emergency services on this number.' }),
    }),
  )
  .output(z.object({ data: PhoneNumberWithVoiceSettingsSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: PhoneNumberWithMessagingSettingsSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      messaging_product: z
        .string()
        .meta({
          description: 'The requested messaging product the number should be on',
          examples: ['P2P'],
        })
        .exactOptional(),
      messaging_profile_id: z
        .string()
        .meta({ description: 'Unique identifier for a messaging profile.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PhoneNumberWithMessagingSettingsSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: PhoneNumberWithVoiceSettingsSchema.exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['1293384261075731499'] }),
      call_forwarding: CallForwardingSchema.exactOptional(),
      call_recording: CallRecordingSchema.exactOptional(),
      cnam_listing: CnamListingSchema.exactOptional(),
      media_features: MediaFeaturesSchema.exactOptional(),
      tech_prefix_enabled: z
        .boolean()
        .default(false)
        .meta({ description: 'Controls whether a tech prefix is enabled for this phone number.' })
        .exactOptional(),
      translated_number: z
        .string()
        .meta({
          description:
            'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
        })
        .exactOptional(),
      usage_payment_method: z
        .enum(['pay-per-minute', 'channel'])
        .default('pay-per-minute')
        .meta({
          description:
            'Controls whether a number is billed per minute or uses your concurrent channels.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PhoneNumberWithVoiceSettingsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
