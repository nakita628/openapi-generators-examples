import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteSamplingRuleResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteSamplingRuleRouter = t.router({
  postDeleteSamplingRule: t.procedure
    .input(
      v.partial(
        v.object({
          RuleName: v.pipe(
            v.string(),
            v.description(
              'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
            ),
          ),
          RuleARN: v.pipe(
            v.string(),
            v.description(
              'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
            ),
          ),
        }),
      ),
    )
    .output(DeleteSamplingRuleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
