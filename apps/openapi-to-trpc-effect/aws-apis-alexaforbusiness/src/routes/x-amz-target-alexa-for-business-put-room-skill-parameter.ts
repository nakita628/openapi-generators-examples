import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutRoomSkillParameterRequestSchema,
  PutRoomSkillParameterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessPutRoomSkillParameterRouter = t.router({
  postXAmzTargetAlexaForBusinessPutRoomSkillParameter: t.procedure
    .input(Schema.toStandardSchemaV1(PutRoomSkillParameterRequestSchema))
    .output(Schema.toStandardSchemaV1(PutRoomSkillParameterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
