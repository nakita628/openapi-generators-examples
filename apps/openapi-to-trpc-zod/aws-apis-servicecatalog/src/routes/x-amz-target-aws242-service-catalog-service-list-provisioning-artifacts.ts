import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListProvisioningArtifactsInputSchema,
  ListProvisioningArtifactsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifacts: t.procedure
    .input(ListProvisioningArtifactsInputSchema)
    .output(ListProvisioningArtifactsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
