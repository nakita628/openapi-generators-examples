import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListServiceSpecificCredentialsRouter = t.router({
  getActionListServiceSpecificCredentials: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
        ServiceName: z.string().exactOptional(),
        Action: z.literal('ListServiceSpecificCredentials'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListServiceSpecificCredentials: t.procedure
    .input(
      z.object({
        Action: z.literal('ListServiceSpecificCredentials'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
