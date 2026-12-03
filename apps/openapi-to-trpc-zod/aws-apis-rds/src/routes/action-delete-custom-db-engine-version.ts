import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteCustomDBEngineVersionRouter = t.router({
  getActionDeleteCustomDBEngineVersion: t.procedure
    .input(
      z.object({
        Engine: z
          .string()
          .regex(/^[A-Za-z0-9-]{1,35}$/)
          .min(1)
          .max(35),
        EngineVersion: z
          .string()
          .regex(/^[a-z0-9_.-]{1,60}$/)
          .min(1)
          .max(60),
        Action: z.literal('DeleteCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomDBEngineVersion: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
