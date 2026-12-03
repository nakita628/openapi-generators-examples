import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateUserProfileRequestSchema, UpdateUserProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419UpdateUserProfileRouter = t.router({
  postXAmzTargetCodeStar20170419UpdateUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUserProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
