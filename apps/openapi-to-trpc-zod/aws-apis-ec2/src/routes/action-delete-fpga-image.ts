import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteFpgaImageRouter = t.router({
  getActionDeleteFpgaImage: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        FpgaImageId: z.string(),
        Action: z.literal('DeleteFpgaImage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteFpgaImage: t.procedure
    .input(z.object({ Action: z.literal('DeleteFpgaImage'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
