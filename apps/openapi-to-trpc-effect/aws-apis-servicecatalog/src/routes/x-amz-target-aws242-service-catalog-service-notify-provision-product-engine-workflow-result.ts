import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  NotifyProvisionProductEngineWorkflowResultInputSchema,
  NotifyProvisionProductEngineWorkflowResultOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResult: t.procedure
      .input(Schema.toStandardSchemaV1(NotifyProvisionProductEngineWorkflowResultInputSchema))
      .output(Schema.toStandardSchemaV1(NotifyProvisionProductEngineWorkflowResultOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
