import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteUserProfileRequestSchema, DeleteUserProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419DeleteUserProfileRouter = t.router({
  postXAmzTargetCodeStar20170419DeleteUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteUserProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
