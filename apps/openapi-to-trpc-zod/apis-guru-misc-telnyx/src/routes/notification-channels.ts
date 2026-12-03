import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationChannelSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationChannelsRouter = t.router({
  getNotificationChannels: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[channel_type_id][eq]': z
          .enum(['webhook', 'sms', 'email', 'voice'])
          .meta({ examples: ['webhook'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationChannelSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationChannels: t.procedure
    .input(NotificationChannelSchema)
    .output(z.object({ data: NotificationChannelSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationChannelsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationChannelSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationChannelsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationChannelSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationChannelsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        channel_destination: z
          .string()
          .meta({
            description: 'The destination associated with the channel type.',
            examples: ['+13125550000'],
          })
          .exactOptional(),
        channel_type_id: z
          .enum(['sms', 'voice', 'email', 'webhook'])
          .meta({ description: 'A Channel Type ID' })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 formatted date indicating when the resource was created.',
            examples: ['2019-10-15T10:07:15.527Z'],
            readOnly: true,
          })
          .exactOptional(),
        notification_profile_id: z
          .string()
          .meta({
            description: 'A UUID reference to the associated Notification Profile.',
            examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
          })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 formatted date indicating when the resource was updated.',
            examples: ['2019-10-15T10:07:15.527Z'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: NotificationChannelSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
