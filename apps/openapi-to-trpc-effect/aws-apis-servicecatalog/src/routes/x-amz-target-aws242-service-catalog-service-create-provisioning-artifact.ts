import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateProvisioningArtifactInputSchema,
  CreateProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifact: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProvisioningArtifactInputSchema))
    .output(Schema.toStandardSchemaV1(CreateProvisioningArtifactOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
