import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDisassociateServiceActionFromProvisioningArtifactInputSchema,
  BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifact:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(
            BatchDisassociateServiceActionFromProvisioningArtifactInputSchema,
          ),
        )
        .output(
          Schema.toStandardSchemaV1(
            BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema,
          ),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
