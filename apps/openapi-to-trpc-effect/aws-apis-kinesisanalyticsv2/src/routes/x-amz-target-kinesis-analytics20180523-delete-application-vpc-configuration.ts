import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteApplicationVpcConfigurationRequestSchema,
  DeleteApplicationVpcConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApplicationVpcConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteApplicationVpcConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
