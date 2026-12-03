import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRepositoryCatalogDataRequestSchema,
  GetRepositoryCatalogDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataRouter = t.router({
  postXAmzTargetSpencerFrontendServiceGetRepositoryCatalogData: t.procedure
    .input(Schema.toStandardSchemaV1(GetRepositoryCatalogDataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRepositoryCatalogDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
