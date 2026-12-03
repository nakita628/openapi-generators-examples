import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutRoomSkillParameterRequestSchema,
  PutRoomSkillParameterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessPutRoomSkillParameterRouter = t.router({
  postXAmzTargetAlexaForBusinessPutRoomSkillParameter: t.procedure
    .input(PutRoomSkillParameterRequestSchema)
    .output(PutRoomSkillParameterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
