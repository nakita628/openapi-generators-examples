import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPutInsightRuleRouter = t.router({
  getActionPutInsightRule: t.procedure
    .input(
      v.object({
        RuleName: v.pipe(
          v.string(),
          v.regex(/[\x20-\x7E]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        RuleState: v.optional(
          v.pipe(v.string(), v.regex(/[\x20-\x7E]+/), v.minCodePoints(1), v.maxCodePoints(32)),
        ),
        RuleDefinition: v.pipe(
          v.string(),
          v.regex(/[\x00-\x7F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(8192),
        ),
        Tags: v.optional(v.array(TagSchema)),
        Action: v.literal('PutInsightRule'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutInsightRule: t.procedure
    .input(v.object({ Action: v.literal('PutInsightRule'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
