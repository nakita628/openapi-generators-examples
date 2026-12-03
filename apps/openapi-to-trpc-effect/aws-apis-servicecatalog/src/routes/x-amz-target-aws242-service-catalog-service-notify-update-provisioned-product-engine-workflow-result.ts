import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema,
  NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResult:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema),
        )
        .output(
          Schema.toStandardSchemaV1(NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
