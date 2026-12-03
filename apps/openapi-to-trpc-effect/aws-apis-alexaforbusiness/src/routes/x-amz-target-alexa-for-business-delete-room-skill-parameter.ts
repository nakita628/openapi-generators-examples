import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRoomSkillParameterRequestSchema,
  DeleteRoomSkillParameterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteRoomSkillParameterRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteRoomSkillParameter: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRoomSkillParameterRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRoomSkillParameterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
