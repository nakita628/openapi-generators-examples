import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyCustomDBEngineVersionRouter = t.router({
  getActionModifyCustomDBEngineVersion: t.procedure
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
        Description: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        Status: z.enum(['available', 'inactive', 'inactive-except-restore']).exactOptional(),
        Action: z.literal('ModifyCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCustomDBEngineVersion: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
