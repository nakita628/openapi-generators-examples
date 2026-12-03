import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(
      z.object({
        key: z.string(),
        token: z.string(),
        idBoard: z
          .string()
          .meta({
            description:
              'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'One of: active, disconnected or idle' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionsSocket: t.procedure
    .input(z.object({ key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionsIdSession: t.procedure
    .input(
      z.object({
        idSession: z.string(),
        key: z.string(),
        token: z.string(),
        idBoard: z
          .string()
          .meta({
            description:
              'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'One of: active, disconnected or idle' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionsIdSessionStatus: t.procedure
    .input(
      z.object({
        idSession: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'One of: active, disconnected or idle' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
