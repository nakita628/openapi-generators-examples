import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteSecurityGroupRouter = t.router({
  getActionDeleteSecurityGroup: t.procedure
    .input(
      z.object({
        GroupId: z.string().exactOptional(),
        GroupName: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteSecurityGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSecurityGroup: t.procedure
    .input(z.object({ Action: z.literal('DeleteSecurityGroup'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
