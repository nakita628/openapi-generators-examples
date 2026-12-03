import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  putNotificationsMarkReadJson: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('(optional) Leave off to mark all notifications as\nread'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ success: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
