import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutSkillAuthorizationRequestSchema,
  PutSkillAuthorizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessPutSkillAuthorizationRouter = t.router({
  postXAmzTargetAlexaForBusinessPutSkillAuthorization: t.procedure
    .input(PutSkillAuthorizationRequestSchema)
    .output(PutSkillAuthorizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
