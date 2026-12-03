import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateServiceActionWithProvisioningArtifactInputSchema,
  AssociateServiceActionWithProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifact:
      t.procedure
        .input(Schema.toStandardSchemaV1(AssociateServiceActionWithProvisioningArtifactInputSchema))
        .output(
          Schema.toStandardSchemaV1(AssociateServiceActionWithProvisioningArtifactOutputSchema),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
