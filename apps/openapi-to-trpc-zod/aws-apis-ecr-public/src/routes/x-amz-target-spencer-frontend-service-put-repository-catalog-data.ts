import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutRepositoryCatalogDataRequestSchema,
  PutRepositoryCatalogDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServicePutRepositoryCatalogDataRouter = t.router({
  postXAmzTargetSpencerFrontendServicePutRepositoryCatalogData: t.procedure
    .input(PutRepositoryCatalogDataRequestSchema)
    .output(PutRepositoryCatalogDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
