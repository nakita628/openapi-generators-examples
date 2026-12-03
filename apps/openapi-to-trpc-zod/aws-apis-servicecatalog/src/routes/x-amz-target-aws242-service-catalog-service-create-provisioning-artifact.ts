import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateProvisioningArtifactInputSchema,
  CreateProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifact: t.procedure
    .input(CreateProvisioningArtifactInputSchema)
    .output(CreateProvisioningArtifactOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
