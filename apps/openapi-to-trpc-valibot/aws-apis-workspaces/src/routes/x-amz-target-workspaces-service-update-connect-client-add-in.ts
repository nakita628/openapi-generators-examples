import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateConnectClientAddInRequestSchema,
  UpdateConnectClientAddInResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceUpdateConnectClientAddInRouter = t.router({
  postXAmzTargetWorkspacesServiceUpdateConnectClientAddIn: t.procedure
    .input(UpdateConnectClientAddInRequestSchema)
    .output(UpdateConnectClientAddInResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
