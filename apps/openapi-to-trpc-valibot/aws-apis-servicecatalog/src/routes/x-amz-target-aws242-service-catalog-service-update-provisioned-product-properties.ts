import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateProvisionedProductPropertiesInputSchema,
  UpdateProvisionedProductPropertiesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductProperties: t.procedure
      .input(UpdateProvisionedProductPropertiesInputSchema)
      .output(UpdateProvisionedProductPropertiesOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
