import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeServiceActionExecutionParametersInputSchema,
  DescribeServiceActionExecutionParametersOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParameters: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeServiceActionExecutionParametersInputSchema))
      .output(Schema.toStandardSchemaV1(DescribeServiceActionExecutionParametersOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
