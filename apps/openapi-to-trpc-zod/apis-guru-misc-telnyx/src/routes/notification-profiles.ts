import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationProfileSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationProfilesRouter = t.router({
  getNotificationProfiles: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationProfileSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationProfiles: t.procedure
    .input(NotificationProfileSchema)
    .output(z.object({ data: NotificationProfileSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationProfilesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationProfileSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationProfilesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: NotificationProfileSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationProfilesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'ISO 8601 formatted date indicating when the resource was created.',
            examples: ['2019-10-15T10:07:15.527Z'],
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'A human readable name.' }).exactOptional(),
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
    .output(z.object({ data: NotificationProfileSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
