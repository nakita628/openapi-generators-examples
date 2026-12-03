import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateConnectClientAddInRequestSchema,
  CreateConnectClientAddInResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateConnectClientAddInRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateConnectClientAddIn: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConnectClientAddInRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateConnectClientAddInResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
