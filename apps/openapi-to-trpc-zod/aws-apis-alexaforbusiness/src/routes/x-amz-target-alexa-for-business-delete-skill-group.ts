import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSkillGroupRequestSchema, DeleteSkillGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteSkillGroup: t.procedure
    .input(DeleteSkillGroupRequestSchema)
    .output(DeleteSkillGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
