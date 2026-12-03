import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteUserProfileRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeleteUserProfileRouter = t.router({
  postXAmzTargetOpsWorks20130218DeleteUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserProfileRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
