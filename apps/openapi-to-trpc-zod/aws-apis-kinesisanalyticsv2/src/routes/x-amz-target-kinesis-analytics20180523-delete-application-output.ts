import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApplicationOutputRequestSchema,
  DeleteApplicationOutputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationOutputRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationOutput: t.procedure
    .input(DeleteApplicationOutputRequestSchema)
    .output(DeleteApplicationOutputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
