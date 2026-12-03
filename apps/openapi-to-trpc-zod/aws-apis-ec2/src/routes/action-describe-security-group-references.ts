import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSecurityGroupReferencesRouter = t.router({
  getActionDescribeSecurityGroupReferences: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        GroupId: z.array(z.intersection(SecurityGroupIdSchema, z.any())),
        Action: z.literal('DescribeSecurityGroupReferences'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSecurityGroupReferences: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeSecurityGroupReferences'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
