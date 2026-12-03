import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteConnectClientAddInRequestSchema,
  DeleteConnectClientAddInResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteConnectClientAddInRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteConnectClientAddIn: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConnectClientAddInRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteConnectClientAddInResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
