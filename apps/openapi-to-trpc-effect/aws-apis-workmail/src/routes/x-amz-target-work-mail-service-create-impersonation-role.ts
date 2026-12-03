import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateImpersonationRoleRequestSchema,
  CreateImpersonationRoleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateImpersonationRoleRouter = t.router({
  postXAmzTargetWorkMailServiceCreateImpersonationRole: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImpersonationRoleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateImpersonationRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
