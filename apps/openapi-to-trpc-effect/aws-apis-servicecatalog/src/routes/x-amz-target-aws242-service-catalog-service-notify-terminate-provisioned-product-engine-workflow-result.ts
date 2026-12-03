import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema,
  NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResult:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(
            NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema,
          ),
        )
        .output(
          Schema.toStandardSchemaV1(
            NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema,
          ),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
