import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateProvisionedProductPropertiesInputSchema,
  UpdateProvisionedProductPropertiesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductProperties: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateProvisionedProductPropertiesInputSchema))
      .output(Schema.toStandardSchemaV1(UpdateProvisionedProductPropertiesOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
