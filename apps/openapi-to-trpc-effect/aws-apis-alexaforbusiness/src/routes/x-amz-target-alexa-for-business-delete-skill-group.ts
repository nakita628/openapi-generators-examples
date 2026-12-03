import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSkillGroupRequestSchema, DeleteSkillGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteSkillGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSkillGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSkillGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
