import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateSkillFromSkillGroupRequestSchema,
  DisassociateSkillFromSkillGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroup: t.procedure
    .input(DisassociateSkillFromSkillGroupRequestSchema)
    .output(DisassociateSkillFromSkillGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
