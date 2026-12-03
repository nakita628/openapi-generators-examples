import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationSettingSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationSettingsRouter = t.router({
  getNotificationSettings: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[notification_profile_id][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[notification_channel][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[notification_event_condition_id][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[associated_record_type][eq]': z
          .enum(['account', 'phone_number'])
          .meta({ examples: ['phone_number'] })
          .exactOptional(),
        'filter[status][eq]': z
          .enum([
            'enabled',
            'enable-received',
            'enable-pending',
            'enable-submtited',
            'delete-received',
            'delete-pending',
            'delete-submitted',
            'deleted',
          ])
          .meta({ examples: ['enable-received'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationSettingSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationSettings: t.procedure
    .input(NotificationSettingSchema)
    .output(z.object({ data: NotificationSettingSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationSettingSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationSettingsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationSettingSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
