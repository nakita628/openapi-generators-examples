import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListApprovalRuleTemplatesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListApprovalRuleTemplatesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListApprovalRuleTemplates: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListApprovalRuleTemplatesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
