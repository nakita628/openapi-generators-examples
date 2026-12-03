import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const messagingProfilesRouter = t.router({
  getMessagingProfiles: t.procedure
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
      v.partial(v.object({ data: v.array(MessagingProfileSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingProfiles: t.procedure
    .input(CreateMessagingProfileRequestSchema)
    .output(v.partial(v.object({ data: MessagingProfileSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MessagingProfileSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagingProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MessagingProfileSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagingProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 formatted date indicating when the resource was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Specifies whether the messaging profile is enabled or not.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('A user friendly name for the messaging profile.')),
        ),
        number_pool_settings: v.optional(NumberPoolSettingsSchema),
        record_type: v.optional(
          v.pipe(
            v.literal('messaging_profile'),
            v.description('Identifies the type of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 formatted date indicating when the resource was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        url_shortener_settings: v.optional(UrlShortenerSettingsSchema),
        v1_secret: v.optional(
          v.pipe(v.string(), v.description('Secret used to authenticate with v1 endpoints.')),
        ),
        webhook_api_version: v.optional(
          v.pipe(
            v.picklist(['1', '2', '2010-04-01']),
            v.description(
              'Determines which webhook format will be used, Telnyx API v1, v2, or a legacy 2010-04-01 format.',
            ),
          ),
        ),
        webhook_failover_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description(
              'The failover URL where webhooks related to this messaging profile will be sent if sending to the primary URL fails.',
            ),
          ),
        ),
        webhook_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description('The URL where webhooks related to this messaging profile will be sent.'),
          ),
        ),
        whitelisted_destinations: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
                  v.description('ISO 3166-1 alpha-2 country code.'),
                ),
              ),
            ),
            v.description(
              'Destinations to which the messaging profile is allowed to send. If set to `null`, all destinations will be allowed. Setting a value of `["*"]` has the equivalent effect. The elements in the list must be valid ISO 3166-1 alpha-2 country codes.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MessagingProfileSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProfilesIdMetrics: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        time_frame: v.optional(v.picklist(['1h', '3h', '24h', '3d', '7d', '30d']), '24h'),
      }),
    )
    .output(v.partial(v.object({ data: MessagingProfileDetailedMetricsSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProfilesIdPhoneNumbers: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingProfilesIdShortCodes: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ShortCodeSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
