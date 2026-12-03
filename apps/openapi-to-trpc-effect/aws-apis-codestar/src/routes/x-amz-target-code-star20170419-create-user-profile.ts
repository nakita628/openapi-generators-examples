import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUserProfileRequestSchema, CreateUserProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419CreateUserProfileRouter = t.router({
  postXAmzTargetCodeStar20170419CreateUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
