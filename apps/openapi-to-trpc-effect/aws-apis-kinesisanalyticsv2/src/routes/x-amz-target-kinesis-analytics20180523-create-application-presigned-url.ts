import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateApplicationPresignedUrlRequestSchema,
  CreateApplicationPresignedUrlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrl: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApplicationPresignedUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateApplicationPresignedUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
