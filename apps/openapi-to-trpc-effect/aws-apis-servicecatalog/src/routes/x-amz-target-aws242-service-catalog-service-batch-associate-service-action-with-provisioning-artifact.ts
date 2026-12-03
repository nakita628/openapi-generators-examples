import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchAssociateServiceActionWithProvisioningArtifactInputSchema,
  BatchAssociateServiceActionWithProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifact:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(BatchAssociateServiceActionWithProvisioningArtifactInputSchema),
        )
        .output(
          Schema.toStandardSchemaV1(
            BatchAssociateServiceActionWithProvisioningArtifactOutputSchema,
          ),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
