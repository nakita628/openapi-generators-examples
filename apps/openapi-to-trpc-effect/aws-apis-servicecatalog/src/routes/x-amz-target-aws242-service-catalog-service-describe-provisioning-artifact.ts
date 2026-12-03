import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeProvisioningArtifactInputSchema,
  DescribeProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifact: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProvisioningArtifactInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeProvisioningArtifactOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
