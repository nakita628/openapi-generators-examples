import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSkillGroupRequestSchema, CreateSkillGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateSkillGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSkillGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSkillGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
