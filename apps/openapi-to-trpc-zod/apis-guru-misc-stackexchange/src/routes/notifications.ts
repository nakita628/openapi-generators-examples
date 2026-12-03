import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      z.object({
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsUnread: t.procedure
    .input(
      z.object({
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
