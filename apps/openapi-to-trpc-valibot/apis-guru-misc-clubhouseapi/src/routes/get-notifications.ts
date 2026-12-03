import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getNotificationsRouter = t.router({
  getGetNotifications: t.procedure
    .input(
      v.partial(
        v.object({
          page_size: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
