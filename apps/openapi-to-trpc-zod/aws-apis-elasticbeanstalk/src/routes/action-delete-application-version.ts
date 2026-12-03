import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteApplicationVersionRouter = t.router({
  getActionDeleteApplicationVersion: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100),
        VersionLabel: z.string().min(1).max(100),
        DeleteSourceBundle: z.boolean().exactOptional(),
        Action: z.literal('DeleteApplicationVersion'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteApplicationVersion: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteApplicationVersion'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
