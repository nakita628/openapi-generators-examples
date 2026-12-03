import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddApplicationVpcConfigurationRequestSchema,
  AddApplicationVpcConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(AddApplicationVpcConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(AddApplicationVpcConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
