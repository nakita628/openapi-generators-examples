import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteImpersonationRoleRequestSchema,
  DeleteImpersonationRoleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteImpersonationRoleRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteImpersonationRole: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteImpersonationRoleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteImpersonationRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
