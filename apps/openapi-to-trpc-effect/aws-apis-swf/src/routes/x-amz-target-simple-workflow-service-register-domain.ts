import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterDomainInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRegisterDomainRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRegisterDomain: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterDomainInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
