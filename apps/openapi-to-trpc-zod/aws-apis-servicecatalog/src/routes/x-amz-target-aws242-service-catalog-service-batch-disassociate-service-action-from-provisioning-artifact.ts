import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDisassociateServiceActionFromProvisioningArtifactInputSchema,
  BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifact:
      t.procedure
        .input(BatchDisassociateServiceActionFromProvisioningArtifactInputSchema)
        .output(BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
