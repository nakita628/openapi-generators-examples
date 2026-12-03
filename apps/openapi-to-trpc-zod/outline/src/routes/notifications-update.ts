import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const notificationsUpdateRouter = t.router({
  postNotificationsUpdate: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the notification.' }),
        viewedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The date and time the notification was viewed, or `null` to mark it unviewed.',
          })
          .exactOptional(),
        archivedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The date and time the notification was archived, or `null` to unarchive it.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: NotificationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
