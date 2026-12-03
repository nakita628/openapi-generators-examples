import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateSkillFromSkillGroupRequestSchema,
  DisassociateSkillFromSkillGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateSkillFromSkillGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateSkillFromSkillGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
