import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteProvisioningArtifactInputSchema,
  DeleteProvisioningArtifactOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifact: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProvisioningArtifactInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteProvisioningArtifactOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
