import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddApplicationVpcConfigurationRequestSchema,
  AddApplicationVpcConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfiguration: t.procedure
    .input(AddApplicationVpcConfigurationRequestSchema)
    .output(AddApplicationVpcConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
