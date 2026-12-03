import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDisassociateUserStackRequestSchema,
  BatchDisassociateUserStackResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStack: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDisassociateUserStackRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDisassociateUserStackResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
