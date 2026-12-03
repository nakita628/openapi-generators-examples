import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchAssociateUserStackRequestSchema,
  BatchAssociateUserStackResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStack: t.procedure
    .input(Schema.toStandardSchemaV1(BatchAssociateUserStackRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchAssociateUserStackResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
