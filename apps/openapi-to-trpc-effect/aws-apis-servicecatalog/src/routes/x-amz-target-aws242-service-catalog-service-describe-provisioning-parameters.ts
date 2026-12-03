import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeProvisioningParametersInputSchema,
  DescribeProvisioningParametersOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParameters: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProvisioningParametersInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeProvisioningParametersOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
