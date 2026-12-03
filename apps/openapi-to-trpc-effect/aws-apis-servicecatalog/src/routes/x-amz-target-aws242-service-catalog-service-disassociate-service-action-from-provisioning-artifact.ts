import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateServiceActionFromProvisioningArtifactInputSchema,
  DisassociateServiceActionFromProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifact:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(DisassociateServiceActionFromProvisioningArtifactInputSchema),
        )
        .output(
          Schema.toStandardSchemaV1(DisassociateServiceActionFromProvisioningArtifactOutputSchema),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
