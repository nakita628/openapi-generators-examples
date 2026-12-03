import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApproveSkillRequestSchema, ApproveSkillResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessApproveSkillRouter = t.router({
  postXAmzTargetAlexaForBusinessApproveSkill: t.procedure
    .input(Schema.toStandardSchemaV1(ApproveSkillRequestSchema))
    .output(Schema.toStandardSchemaV1(ApproveSkillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
