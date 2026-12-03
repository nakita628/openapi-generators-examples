import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSkillGroupRequestSchema, UpdateSkillGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateSkillGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSkillGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSkillGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
