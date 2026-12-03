import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListProvisioningArtifactsInputSchema,
  ListProvisioningArtifactsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifacts: t.procedure
    .input(Schema.toStandardSchemaV1(ListProvisioningArtifactsInputSchema))
    .output(Schema.toStandardSchemaV1(ListProvisioningArtifactsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
