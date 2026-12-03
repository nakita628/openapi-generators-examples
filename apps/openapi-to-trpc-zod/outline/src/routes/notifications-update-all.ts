import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const notificationsUpdateAllRouter = t.router({
  postNotificationsUpdateAll: t.procedure
    .input(
      z.object({
        viewedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
          })
          .exactOptional(),
        archivedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time to archive notifications, or `null` to unarchive them.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
