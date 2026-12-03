import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchAssociateUserStackRequestSchema,
  BatchAssociateUserStackResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStack: t.procedure
    .input(BatchAssociateUserStackRequestSchema)
    .output(BatchAssociateUserStackResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
