import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateUserProfileRequestSchema, UpdateUserProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateUserProfileRouter = t.router({
  postXAmzTargetSageMakerUpdateUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUserProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
