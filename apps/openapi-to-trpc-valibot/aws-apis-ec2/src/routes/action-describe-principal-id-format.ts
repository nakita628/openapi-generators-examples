import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribePrincipalIdFormatRouter = t.router({
  getActionDescribePrincipalIdFormat: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Resource: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribePrincipalIdFormat'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePrincipalIdFormat: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribePrincipalIdFormat'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
