import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbers: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersCsvDownloads: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CsvDownloadSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersCsvDownloads: t.procedure
    .output(z.object({ data: z.array(CsvDownloadSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersCsvDownloadsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: z.array(CsvDownloadSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersInboundChannels: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersInboundChannels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersJobs: t.procedure
    .input(
      z.object({
        'filter[type]': z
          .enum(['update_emergency_settings', 'delete_phone_numbers', 'update_phone_numbers'])
          .meta({
            description: 'Identifies the type of the background job.',
            examples: ['update_emergency_settings'],
          })
          .exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersJobsDeletePhoneNumbers: t.procedure
    .input(PhoneNumbersJobDeletePhoneNumbersRequestSchema)
    .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersJobsUpdateEmergencySettings: t.procedure
    .input(PhoneNumbersJobUpdateEmergencySettingsRequestSchema)
    .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersJobsUpdatePhoneNumbers: t.procedure
    .input(PhoneNumbersJobUpdatePhoneNumbersRequestSchema)
    .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersJobsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: PhoneNumbersJobSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersMessaging: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PhoneNumberWithMessagingSettingsSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersVoice: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: PhoneNumberDetailedSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: PhoneNumberDeletedDetailedSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersIdActionsEnableEmergency: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersIdMessaging: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: PhoneNumberWithMessagingSettingsSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersIdMessaging: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersIdVoice: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
    .output(z.object({ data: PhoneNumberWithVoiceSettingsSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersIdVoice: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
