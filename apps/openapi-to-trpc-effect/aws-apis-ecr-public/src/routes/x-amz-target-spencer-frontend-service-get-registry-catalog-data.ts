import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRegistryCatalogDataRequestSchema,
  GetRegistryCatalogDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceGetRegistryCatalogDataRouter = t.router({
  postXAmzTargetSpencerFrontendServiceGetRegistryCatalogData: t.procedure
    .input(Schema.toStandardSchemaV1(GetRegistryCatalogDataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRegistryCatalogDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
