import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeprecateDomainInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDeprecateDomainRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDeprecateDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DeprecateDomainInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
