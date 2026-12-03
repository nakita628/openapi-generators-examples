import { initTRPC, TRPCError } from '@trpc/server'
import {
  NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema,
  NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResult:
      t.procedure
        .input(NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema)
        .output(NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
