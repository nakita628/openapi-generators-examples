import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UndeprecateDomainInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceUndeprecateDomainRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceUndeprecateDomain: t.procedure
    .input(Schema.toStandardSchemaV1(UndeprecateDomainInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
