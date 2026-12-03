import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPutInsightRuleRouter = t.router({
  getActionPutInsightRule: t.procedure
    .input(
      z.object({
        RuleName: z
          .string()
          .regex(/[\x20-\x7E]+/)
          .min(1)
          .max(128),
        RuleState: z
          .string()
          .regex(/[\x20-\x7E]+/)
          .min(1)
          .max(32)
          .exactOptional(),
        RuleDefinition: z
          .string()
          .regex(/[\x00-\x7F]+/)
          .min(1)
          .max(8192),
        Tags: z.array(TagSchema).exactOptional(),
        Action: z.literal('PutInsightRule'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutInsightRule: t.procedure
    .input(z.object({ Action: z.literal('PutInsightRule'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
