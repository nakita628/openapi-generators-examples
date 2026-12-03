import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutRegistryCatalogDataRequestSchema,
  PutRegistryCatalogDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServicePutRegistryCatalogDataRouter = t.router({
  postXAmzTargetSpencerFrontendServicePutRegistryCatalogData: t.procedure
    .input(Schema.toStandardSchemaV1(PutRegistryCatalogDataRequestSchema))
    .output(Schema.toStandardSchemaV1(PutRegistryCatalogDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
