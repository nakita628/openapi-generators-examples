import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutAccountSettingDefaultRequestSchema,
  PutAccountSettingDefaultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingDefaultRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingDefault: t.procedure
    .input(PutAccountSettingDefaultRequestSchema)
    .output(PutAccountSettingDefaultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
