import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResolveCustomerRequestSchema, ResolveCustomerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMPMeteringServiceResolveCustomerRouter = t.router({
  postXAmzTargetAWSMPMeteringServiceResolveCustomer: t.procedure
    .input(Schema.toStandardSchemaV1(ResolveCustomerRequestSchema))
    .output(Schema.toStandardSchemaV1(ResolveCustomerResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
