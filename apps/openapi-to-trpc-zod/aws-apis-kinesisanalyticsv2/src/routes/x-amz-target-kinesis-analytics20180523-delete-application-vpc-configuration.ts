import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApplicationVpcConfigurationRequestSchema,
  DeleteApplicationVpcConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfiguration: t.procedure
    .input(DeleteApplicationVpcConfigurationRequestSchema)
    .output(DeleteApplicationVpcConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
