import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbers: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersCsvDownloads: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CsvDownloadSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersCsvDownloads: t.procedure
    .output(v.partial(v.object({ data: v.array(CsvDownloadSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersCsvDownloadsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: v.array(CsvDownloadSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersInboundChannels: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersInboundChannels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersJobs: t.procedure
    .input(
      v.object({
        'filter[type]': v.optional(
          v.pipe(
            v.picklist([
              'update_emergency_settings',
              'delete_phone_numbers',
              'update_phone_numbers',
            ]),
            v.description('Identifies the type of the background job.'),
            v.metadata({ examples: ['update_emergency_settings'] }),
          ),
        ),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        sort: v.optional(v.pipe(v.literal('created_at'), v.metadata({ examples: ['created_at'] }))),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(PhoneNumbersJobSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersJobsDeletePhoneNumbers: t.procedure
    .input(PhoneNumbersJobDeletePhoneNumbersRequestSchema)
    .output(v.partial(v.object({ data: PhoneNumbersJobSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersJobsUpdateEmergencySettings: t.procedure
    .input(PhoneNumbersJobUpdateEmergencySettingsRequestSchema)
    .output(v.partial(v.object({ data: PhoneNumbersJobSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersJobsUpdatePhoneNumbers: t.procedure
    .input(PhoneNumbersJobUpdatePhoneNumbersRequestSchema)
    .output(v.partial(v.object({ data: PhoneNumbersJobSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersJobsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: PhoneNumbersJobSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersMessaging: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersVoice: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: PhoneNumberDetailedSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: PhoneNumberDeletedDetailedSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersId: t.procedure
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
        number_level_routing: v.pipe(
          v.optional(v.picklist(['enabled', 'disabled']), 'enabled'),
          v.description(
            'Specifies whether the number can have overrides to the routing settings on itself (enabled) or if it uses the associated connection for all routing settings (disabled). Defaults to enabled but will be changed to disabled in the future. There are performance advantages to using disabled and setting all routing information at the connection level.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersIdActionsEnableEmergency: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersIdMessaging: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: PhoneNumberWithMessagingSettingsSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersIdMessaging: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersIdVoice: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersIdVoice: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        call_forwarding: v.optional(CallForwardingSchema),
        call_recording: v.optional(CallRecordingSchema),
        cnam_listing: v.optional(CnamListingSchema),
        media_features: v.optional(MediaFeaturesSchema),
        tech_prefix_enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Controls whether a tech prefix is enabled for this phone number.'),
        ),
        translated_number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field allows you to rewrite the destination number of an inbound call before the call is routed to you. The value of this field may be any alphanumeric value, and the value will replace the number originally dialed.',
            ),
          ),
        ),
        usage_payment_method: v.pipe(
          v.optional(v.picklist(['pay-per-minute', 'channel']), 'pay-per-minute'),
          v.description(
            'Controls whether a number is billed per minute or uses your concurrent channels.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PhoneNumberWithVoiceSettingsSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
