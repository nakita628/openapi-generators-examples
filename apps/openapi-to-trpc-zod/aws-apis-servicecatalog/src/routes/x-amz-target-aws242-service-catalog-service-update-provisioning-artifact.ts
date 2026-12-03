import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateProvisioningArtifactInputSchema,
  UpdateProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifact: t.procedure
    .input(UpdateProvisioningArtifactInputSchema)
    .output(UpdateProvisioningArtifactOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
