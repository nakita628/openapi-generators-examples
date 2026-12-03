import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEndpointConfigInputSchema,
  DescribeEndpointConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeEndpointConfigRouter = t.router({
  postXAmzTargetSageMakerDescribeEndpointConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEndpointConfigInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeEndpointConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
