import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const inboxRouter = t.router({
  getInbox: t.procedure
    .input(
      v.partial(
        v.object({
          pagesize: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          filter: v.string(),
          callback: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxUnread: t.procedure
    .input(
      v.partial(
        v.object({
          pagesize: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          filter: v.string(),
          callback: v.string(),
          since: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
