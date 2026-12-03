import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListApprovalRuleTemplatesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListApprovalRuleTemplatesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListApprovalRuleTemplates: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListApprovalRuleTemplatesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
