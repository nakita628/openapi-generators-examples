import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListAccessKeysRouter = t.router({
  getActionListAccessKeys: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        MaxItems: z.int().min(1).max(1000).exactOptional(),
        Action: z.literal('ListAccessKeys'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListAccessKeys: t.procedure
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('ListAccessKeys'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
