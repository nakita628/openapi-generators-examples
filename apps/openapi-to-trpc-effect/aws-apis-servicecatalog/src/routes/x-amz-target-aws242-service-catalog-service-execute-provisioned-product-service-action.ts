import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExecuteProvisionedProductServiceActionInputSchema,
  ExecuteProvisionedProductServiceActionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceAction: t.procedure
      .input(Schema.toStandardSchemaV1(ExecuteProvisionedProductServiceActionInputSchema))
      .output(Schema.toStandardSchemaV1(ExecuteProvisionedProductServiceActionOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
