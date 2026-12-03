import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutSkillAuthorizationRequestSchema,
  PutSkillAuthorizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessPutSkillAuthorizationRouter = t.router({
  postXAmzTargetAlexaForBusinessPutSkillAuthorization: t.procedure
    .input(Schema.toStandardSchemaV1(PutSkillAuthorizationRequestSchema))
    .output(Schema.toStandardSchemaV1(PutSkillAuthorizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
