import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateSkillWithSkillGroupRequestSchema,
  AssociateSkillWithSkillGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroup: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateSkillWithSkillGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateSkillWithSkillGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
