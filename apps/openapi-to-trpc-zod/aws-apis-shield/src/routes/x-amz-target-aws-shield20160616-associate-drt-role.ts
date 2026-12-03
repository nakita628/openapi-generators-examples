import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateDRTRoleRequestSchema, AssociateDRTRoleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616AssociateDRTRoleRouter = t.router({
  postXAmzTargetAWSShield20160616AssociateDRTRole: t.procedure
    .input(AssociateDRTRoleRequestSchema)
    .output(AssociateDRTRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
