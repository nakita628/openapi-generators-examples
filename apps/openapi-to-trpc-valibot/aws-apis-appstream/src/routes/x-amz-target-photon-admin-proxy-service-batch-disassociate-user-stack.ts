import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDisassociateUserStackRequestSchema,
  BatchDisassociateUserStackResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStack: t.procedure
    .input(BatchDisassociateUserStackRequestSchema)
    .output(BatchDisassociateUserStackResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
