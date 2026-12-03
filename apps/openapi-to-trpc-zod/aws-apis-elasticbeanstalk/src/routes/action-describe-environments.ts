import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EnvironmentIdSchema, EnvironmentNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEnvironmentsRouter = t.router({
  getActionDescribeEnvironments: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100).exactOptional(),
        VersionLabel: z.string().min(1).max(100).exactOptional(),
        EnvironmentIds: z.array(EnvironmentIdSchema).exactOptional(),
        EnvironmentNames: z.array(EnvironmentNameSchema).exactOptional(),
        IncludeDeleted: z.boolean().exactOptional(),
        IncludedDeletedBackTo: z.iso.datetime({ offset: true }).exactOptional(),
        MaxRecords: z.int().min(1).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeEnvironments'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironments: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeEnvironments'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
