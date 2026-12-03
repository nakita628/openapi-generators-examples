import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetContainerImagesRequestSchema, GetContainerImagesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerImagesRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerImages: t.procedure
    .input(Schema.toStandardSchemaV1(GetContainerImagesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContainerImagesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
