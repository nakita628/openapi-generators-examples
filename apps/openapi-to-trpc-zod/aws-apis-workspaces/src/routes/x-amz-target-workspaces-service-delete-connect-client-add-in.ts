import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteConnectClientAddInRequestSchema,
  DeleteConnectClientAddInResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteConnectClientAddInRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteConnectClientAddIn: t.procedure
    .input(DeleteConnectClientAddInRequestSchema)
    .output(DeleteConnectClientAddInResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
