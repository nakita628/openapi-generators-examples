import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateDRTRoleRequestSchema, DisassociateDRTRoleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DisassociateDRTRoleRouter = t.router({
  postXAmzTargetAWSShield20160616DisassociateDRTRole: t.procedure
    .input(DisassociateDRTRoleRequestSchema)
    .output(DisassociateDRTRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
