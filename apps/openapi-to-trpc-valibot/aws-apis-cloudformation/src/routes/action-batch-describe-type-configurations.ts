import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TypeConfigurationIdentifierSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchDescribeTypeConfigurationsRouter = t.router({
  getActionBatchDescribeTypeConfigurations: t.procedure
    .input(
      v.object({
        TypeConfigurationIdentifiers: v.pipe(
          v.array(TypeConfigurationIdentifierSchema),
          v.minLength(1),
        ),
        Action: v.literal('BatchDescribeTypeConfigurations'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchDescribeTypeConfigurations: t.procedure
    .input(
      v.object({
        Action: v.literal('BatchDescribeTypeConfigurations'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
