import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateUserProfileRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateUserProfileRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserProfileRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
