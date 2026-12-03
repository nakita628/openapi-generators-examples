import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteCoipPoolRouter = t.router({
  getActionDeleteCoipPool: t.procedure
    .input(
      z.object({
        CoipPoolId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteCoipPool'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCoipPool: t.procedure
    .input(z.object({ Action: z.literal('DeleteCoipPool'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
