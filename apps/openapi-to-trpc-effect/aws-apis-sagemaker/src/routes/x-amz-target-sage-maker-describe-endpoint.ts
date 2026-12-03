import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeEndpointInputSchema, DescribeEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeEndpointRouter = t.router({
  postXAmzTargetSageMakerDescribeEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEndpointInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeEndpointOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
