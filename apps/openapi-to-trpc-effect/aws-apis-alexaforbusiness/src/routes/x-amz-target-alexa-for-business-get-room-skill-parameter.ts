import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRoomSkillParameterRequestSchema,
  GetRoomSkillParameterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetRoomSkillParameterRouter = t.router({
  postXAmzTargetAlexaForBusinessGetRoomSkillParameter: t.procedure
    .input(Schema.toStandardSchemaV1(GetRoomSkillParameterRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRoomSkillParameterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
