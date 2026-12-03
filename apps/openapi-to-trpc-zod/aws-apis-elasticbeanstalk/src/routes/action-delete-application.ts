import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteApplicationRouter = t.router({
  getActionDeleteApplication: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100),
        TerminateEnvByForce: z.boolean().exactOptional(),
        Action: z.literal('DeleteApplication'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteApplication: t.procedure
    .input(z.object({ Action: z.literal('DeleteApplication'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
