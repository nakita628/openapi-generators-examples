import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchAssociateServiceActionWithProvisioningArtifactInputSchema,
  BatchAssociateServiceActionWithProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifact:
      t.procedure
        .input(BatchAssociateServiceActionWithProvisioningArtifactInputSchema)
        .output(BatchAssociateServiceActionWithProvisioningArtifactOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
