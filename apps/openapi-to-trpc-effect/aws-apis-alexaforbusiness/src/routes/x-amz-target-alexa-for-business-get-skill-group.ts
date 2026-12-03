import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSkillGroupRequestSchema, GetSkillGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessGetSkillGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GetSkillGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSkillGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
