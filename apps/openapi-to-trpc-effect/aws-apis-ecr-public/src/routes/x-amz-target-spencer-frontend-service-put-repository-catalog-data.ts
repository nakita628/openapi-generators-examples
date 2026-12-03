import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutRepositoryCatalogDataRequestSchema,
  PutRepositoryCatalogDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServicePutRepositoryCatalogDataRouter = t.router({
  postXAmzTargetSpencerFrontendServicePutRepositoryCatalogData: t.procedure
    .input(Schema.toStandardSchemaV1(PutRepositoryCatalogDataRequestSchema))
    .output(Schema.toStandardSchemaV1(PutRepositoryCatalogDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
