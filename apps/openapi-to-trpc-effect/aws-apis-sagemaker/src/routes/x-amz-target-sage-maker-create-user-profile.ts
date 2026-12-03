import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUserProfileRequestSchema, CreateUserProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateUserProfileRouter = t.router({
  postXAmzTargetSageMakerCreateUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
