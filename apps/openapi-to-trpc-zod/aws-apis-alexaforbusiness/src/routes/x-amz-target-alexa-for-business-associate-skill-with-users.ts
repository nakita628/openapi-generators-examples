import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateSkillWithUsersRequestSchema,
  AssociateSkillWithUsersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateSkillWithUsersRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateSkillWithUsers: t.procedure
    .input(AssociateSkillWithUsersRequestSchema)
    .output(AssociateSkillWithUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
