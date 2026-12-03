import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeHsmConfigurationsRouter = t.router({
  getActionDescribeHsmConfigurations: t.procedure
    .input(
      v.object({
        HsmConfigurationIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        TagKeys: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        TagValues: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('DescribeHsmConfigurations'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeHsmConfigurations: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeHsmConfigurations'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
