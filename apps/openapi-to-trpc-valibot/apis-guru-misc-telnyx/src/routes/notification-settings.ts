import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NotificationSettingSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationSettingsRouter = t.router({
  getNotificationSettings: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[notification_profile_id][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[notification_channel][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[notification_event_condition_id][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[associated_record_type][eq]': v.optional(
          v.pipe(
            v.picklist(['account', 'phone_number']),
            v.metadata({ examples: ['phone_number'] }),
          ),
        ),
        'filter[status][eq]': v.optional(
          v.pipe(
            v.picklist([
              'enabled',
              'enable-received',
              'enable-pending',
              'enable-submtited',
              'delete-received',
              'delete-pending',
              'delete-submitted',
              'deleted',
            ]),
            v.metadata({ examples: ['enable-received'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NotificationSettingSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationSettings: t.procedure
    .input(NotificationSettingSchema)
    .output(v.partial(v.object({ data: NotificationSettingSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsId: t.procedure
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
    .output(v.partial(v.object({ data: NotificationSettingSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationSettingsId: t.procedure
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
    .output(v.partial(v.object({ data: NotificationSettingSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
