import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetImpersonationRoleRequestSchema,
  GetImpersonationRoleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetImpersonationRoleRouter = t.router({
  postXAmzTargetWorkMailServiceGetImpersonationRole: t.procedure
    .input(Schema.toStandardSchemaV1(GetImpersonationRoleRequestSchema))
    .output(Schema.toStandardSchemaV1(GetImpersonationRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
