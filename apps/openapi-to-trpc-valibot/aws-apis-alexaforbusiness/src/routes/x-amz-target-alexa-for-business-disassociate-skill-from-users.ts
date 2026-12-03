import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateSkillFromUsersRequestSchema,
  DisassociateSkillFromUsersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDisassociateSkillFromUsersRouter = t.router({
  postXAmzTargetAlexaForBusinessDisassociateSkillFromUsers: t.procedure
    .input(DisassociateSkillFromUsersRequestSchema)
    .output(DisassociateSkillFromUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
