import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApplicationOutputRequestSchema,
  DeleteApplicationOutputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DeleteApplicationOutputRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814DeleteApplicationOutput: t.procedure
    .input(DeleteApplicationOutputRequestSchema)
    .output(DeleteApplicationOutputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
