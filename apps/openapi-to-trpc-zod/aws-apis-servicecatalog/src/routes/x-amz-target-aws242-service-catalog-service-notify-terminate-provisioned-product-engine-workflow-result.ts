import { initTRPC, TRPCError } from '@trpc/server'
import {
  NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema,
  NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResult:
      t.procedure
        .input(NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema)
        .output(NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
