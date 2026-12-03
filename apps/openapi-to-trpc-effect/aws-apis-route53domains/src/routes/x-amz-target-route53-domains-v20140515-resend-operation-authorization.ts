import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResendOperationAuthorizationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ResendOperationAuthorization: t.procedure
    .input(Schema.toStandardSchemaV1(ResendOperationAuthorizationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
