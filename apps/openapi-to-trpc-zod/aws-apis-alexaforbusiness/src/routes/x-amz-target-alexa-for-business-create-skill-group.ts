import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSkillGroupRequestSchema, CreateSkillGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateSkillGroup: t.procedure
    .input(CreateSkillGroupRequestSchema)
    .output(CreateSkillGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
