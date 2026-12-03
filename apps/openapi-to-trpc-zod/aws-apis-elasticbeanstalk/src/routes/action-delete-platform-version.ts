import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeletePlatformVersionRouter = t.router({
  getActionDeletePlatformVersion: t.procedure
    .input(
      z.object({
        PlatformArn: z.string().exactOptional(),
        Action: z.literal('DeletePlatformVersion'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePlatformVersion: t.procedure
    .input(
      z.object({ Action: z.literal('DeletePlatformVersion'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
