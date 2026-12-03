import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListHsmsRequestSchema, ListHsmsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceListHsmsRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceListHsms: t.procedure
    .input(Schema.toStandardSchemaV1(ListHsmsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListHsmsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
