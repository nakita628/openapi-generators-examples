import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListHapgsRequestSchema, ListHapgsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceListHapgsRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceListHapgs: t.procedure
    .input(Schema.toStandardSchemaV1(ListHapgsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListHapgsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
