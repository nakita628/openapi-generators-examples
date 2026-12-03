import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeregisterImageRouter = t.router({
  getActionDeregisterImage: t.procedure
    .input(
      z.object({
        ImageId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeregisterImage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterImage: t.procedure
    .input(z.object({ Action: z.literal('DeregisterImage'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
