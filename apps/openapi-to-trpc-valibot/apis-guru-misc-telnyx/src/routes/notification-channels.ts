import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NotificationChannelSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationChannelsRouter = t.router({
  getNotificationChannels: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[channel_type_id][eq]': v.optional(
          v.pipe(
            v.picklist(['webhook', 'sms', 'email', 'voice']),
            v.metadata({ examples: ['webhook'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NotificationChannelSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationChannels: t.procedure
    .input(NotificationChannelSchema)
    .output(v.partial(v.object({ data: NotificationChannelSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationChannelsId: t.procedure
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
    .output(v.partial(v.object({ data: NotificationChannelSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationChannelsId: t.procedure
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
    .output(v.partial(v.object({ data: NotificationChannelSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationChannelsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        channel_destination: v.optional(
          v.pipe(
            v.string(),
            v.description('The destination associated with the channel type.'),
            v.metadata({ examples: ['+13125550000'] }),
          ),
        ),
        channel_type_id: v.optional(
          v.pipe(
            v.picklist(['sms', 'voice', 'email', 'webhook']),
            v.description('A Channel Type ID'),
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
            v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
          ),
        ),
        notification_profile_id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID reference to the associated Notification Profile.'),
            v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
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
            v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NotificationChannelSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
