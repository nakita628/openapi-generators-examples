import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateSkillWithUsersRequestSchema,
  AssociateSkillWithUsersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateSkillWithUsersRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateSkillWithUsers: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateSkillWithUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateSkillWithUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
