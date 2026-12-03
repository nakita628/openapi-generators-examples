import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSamplingRuleResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteSamplingRuleRouter = t.router({
  postDeleteSamplingRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RuleName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
            }),
          ),
          RuleARN: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSamplingRuleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
