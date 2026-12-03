import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdateApplicationVersionRouter = t.router({
  getActionUpdateApplicationVersion: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100),
        VersionLabel: z.string().min(1).max(100),
        Description: z.string().max(200).exactOptional(),
        Action: z.literal('UpdateApplicationVersion'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateApplicationVersion: t.procedure
    .input(
      z.object({ Action: z.literal('UpdateApplicationVersion'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
