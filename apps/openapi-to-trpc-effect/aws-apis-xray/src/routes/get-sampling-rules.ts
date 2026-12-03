import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSamplingRulesResultSchema } from '../components'

const t = initTRPC.create()

export const GetSamplingRulesRouter = t.router({
  postGetSamplingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(GetSamplingRulesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
