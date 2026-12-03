import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RejectSkillRequestSchema, RejectSkillResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessRejectSkillRouter = t.router({
  postXAmzTargetAlexaForBusinessRejectSkill: t.procedure
    .input(Schema.toStandardSchemaV1(RejectSkillRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectSkillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
