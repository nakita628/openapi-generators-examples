import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateServiceActionWithProvisioningArtifactInputSchema,
  AssociateServiceActionWithProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifact:
      t.procedure
        .input(AssociateServiceActionWithProvisioningArtifactInputSchema)
        .output(AssociateServiceActionWithProvisioningArtifactOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
