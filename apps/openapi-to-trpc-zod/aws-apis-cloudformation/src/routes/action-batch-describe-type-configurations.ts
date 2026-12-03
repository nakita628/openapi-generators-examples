import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TypeConfigurationIdentifierSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchDescribeTypeConfigurationsRouter = t.router({
  getActionBatchDescribeTypeConfigurations: t.procedure
    .input(
      z.object({
        TypeConfigurationIdentifiers: z.array(TypeConfigurationIdentifierSchema).min(1),
        Action: z.literal('BatchDescribeTypeConfigurations'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchDescribeTypeConfigurations: t.procedure
    .input(
      z.object({
        Action: z.literal('BatchDescribeTypeConfigurations'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
