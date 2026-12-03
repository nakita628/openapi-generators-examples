import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteSkillAuthorizationRequestSchema,
  DeleteSkillAuthorizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteSkillAuthorizationRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteSkillAuthorization: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSkillAuthorizationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSkillAuthorizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
