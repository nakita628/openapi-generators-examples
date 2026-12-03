import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeleteMySessionsCountSchema,
  SessionSchema,
  SuccessfulNativeLoginSchema,
} from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessions: t.procedure
    .input(
      z.object({
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(500n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(SessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessions: t.procedure.output(DeleteMySessionsCountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSessionsTokenExchange: t.procedure
    .input(z.object({ init_code: z.string(), return_to_code: z.string() }))
    .output(SuccessfulNativeLoginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionsWhoami: t.procedure
    .input(z.object({ tokenize_as: z.string().exactOptional() }))
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
