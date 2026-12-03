import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  putNotificationsMarkReadJson: t.procedure
    .input(
      z.object({
        id: z
          .int()
          .meta({ description: '(optional) Leave off to mark all notifications as\nread' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
