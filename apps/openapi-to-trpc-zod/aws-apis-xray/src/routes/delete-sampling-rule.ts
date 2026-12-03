import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteSamplingRuleResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteSamplingRuleRouter = t.router({
  postDeleteSamplingRule: t.procedure
    .input(
      z.object({
        RuleName: z
          .string()
          .meta({
            description:
              'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          })
          .exactOptional(),
        RuleARN: z
          .string()
          .meta({
            description:
              'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          })
          .exactOptional(),
      }),
    )
    .output(DeleteSamplingRuleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
