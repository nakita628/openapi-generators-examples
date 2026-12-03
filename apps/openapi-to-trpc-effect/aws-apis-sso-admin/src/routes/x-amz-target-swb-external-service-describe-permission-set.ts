import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePermissionSetRequestSchema,
  DescribePermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDescribePermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceDescribePermissionSet: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePermissionSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePermissionSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
