import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListApprovalRuleTemplatesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListApprovalRuleTemplatesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListApprovalRuleTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApprovalRuleTemplatesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
