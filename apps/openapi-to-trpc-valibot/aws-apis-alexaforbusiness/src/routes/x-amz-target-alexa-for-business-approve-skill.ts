import { initTRPC, TRPCError } from '@trpc/server'
import { ApproveSkillRequestSchema, ApproveSkillResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessApproveSkillRouter = t.router({
  postXAmzTargetAlexaForBusinessApproveSkill: t.procedure
    .input(ApproveSkillRequestSchema)
    .output(ApproveSkillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
