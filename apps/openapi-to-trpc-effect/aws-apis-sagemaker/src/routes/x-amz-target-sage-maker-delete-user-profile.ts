import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteUserProfileRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteUserProfileRouter = t.router({
  postXAmzTargetSageMakerDeleteUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserProfileRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
