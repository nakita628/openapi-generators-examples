import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePermissionSetRequestSchema,
  DescribePermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDescribePermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceDescribePermissionSet: t.procedure
    .input(DescribePermissionSetRequestSchema)
    .output(DescribePermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
