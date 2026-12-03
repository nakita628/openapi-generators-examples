import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateConnectClientAddInRequestSchema,
  UpdateConnectClientAddInResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceUpdateConnectClientAddInRouter = t.router({
  postXAmzTargetWorkspacesServiceUpdateConnectClientAddIn: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateConnectClientAddInRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateConnectClientAddInResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
