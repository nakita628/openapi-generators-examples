import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateImpersonationRoleRequestSchema,
  UpdateImpersonationRoleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateImpersonationRoleRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateImpersonationRole: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateImpersonationRoleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateImpersonationRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
