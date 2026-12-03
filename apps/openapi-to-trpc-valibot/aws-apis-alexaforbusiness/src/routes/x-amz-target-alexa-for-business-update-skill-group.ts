import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSkillGroupRequestSchema, UpdateSkillGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateSkillGroupRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateSkillGroup: t.procedure
    .input(UpdateSkillGroupRequestSchema)
    .output(UpdateSkillGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
