import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateProvisioningArtifactInputSchema,
  UpdateProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifact: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateProvisioningArtifactInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateProvisioningArtifactOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
