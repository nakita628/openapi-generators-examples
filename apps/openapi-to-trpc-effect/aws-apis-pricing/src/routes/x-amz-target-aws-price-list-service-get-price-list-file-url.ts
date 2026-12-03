import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPriceListFileUrlRequestSchema, GetPriceListFileUrlResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceGetPriceListFileUrlRouter = t.router({
  postXAmzTargetAWSPriceListServiceGetPriceListFileUrl: t.procedure
    .input(Schema.toStandardSchemaV1(GetPriceListFileUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPriceListFileUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
