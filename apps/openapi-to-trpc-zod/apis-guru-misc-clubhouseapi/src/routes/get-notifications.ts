import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getNotificationsRouter = t.router({
  getGetNotifications: t.procedure
    .input(z.object({ page_size: z.int().exactOptional(), page: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
