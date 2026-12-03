import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExecuteProvisionedProductServiceActionInputSchema,
  ExecuteProvisionedProductServiceActionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceAction: t.procedure
      .input(ExecuteProvisionedProductServiceActionInputSchema)
      .output(ExecuteProvisionedProductServiceActionOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
