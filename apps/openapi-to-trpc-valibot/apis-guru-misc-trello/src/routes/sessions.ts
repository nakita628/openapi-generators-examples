import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(v.string(), v.description('One of: active, disconnected or idle')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionsSocket: t.procedure
    .input(v.object({ key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionsIdSession: t.procedure
    .input(
      v.object({
        idSession: v.string(),
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(v.string(), v.description('One of: active, disconnected or idle')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionsIdSessionStatus: t.procedure
    .input(
      v.object({
        idSession: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('One of: active, disconnected or idle')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
