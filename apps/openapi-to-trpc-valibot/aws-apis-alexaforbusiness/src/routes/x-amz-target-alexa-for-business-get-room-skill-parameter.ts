import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRoomSkillParameterRequestSchema,
  GetRoomSkillParameterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetRoomSkillParameterRouter = t.router({
  postXAmzTargetAlexaForBusinessGetRoomSkillParameter: t.procedure
    .input(GetRoomSkillParameterRequestSchema)
    .output(GetRoomSkillParameterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
