import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssumeImpersonationRoleRequestSchema,
  AssumeImpersonationRoleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceAssumeImpersonationRoleRouter = t.router({
  postXAmzTargetWorkMailServiceAssumeImpersonationRole: t.procedure
    .input(Schema.toStandardSchemaV1(AssumeImpersonationRoleRequestSchema))
    .output(Schema.toStandardSchemaV1(AssumeImpersonationRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
