import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateSkillFromUsersRequestSchema,
  DisassociateSkillFromUsersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDisassociateSkillFromUsersRouter = t.router({
  postXAmzTargetAlexaForBusinessDisassociateSkillFromUsers: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateSkillFromUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateSkillFromUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
