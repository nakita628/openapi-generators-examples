import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRegistryCatalogDataRequestSchema,
  GetRegistryCatalogDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceGetRegistryCatalogDataRouter = t.router({
  postXAmzTargetSpencerFrontendServiceGetRegistryCatalogData: t.procedure
    .input(GetRegistryCatalogDataRequestSchema)
    .output(GetRegistryCatalogDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
