import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRoomSkillParameterRequestSchema,
  DeleteRoomSkillParameterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteRoomSkillParameterRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteRoomSkillParameter: t.procedure
    .input(DeleteRoomSkillParameterRequestSchema)
    .output(DeleteRoomSkillParameterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
