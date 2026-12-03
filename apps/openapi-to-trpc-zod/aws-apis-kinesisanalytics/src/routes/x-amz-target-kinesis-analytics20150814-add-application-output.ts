import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddApplicationOutputRequestSchema,
  AddApplicationOutputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814AddApplicationOutputRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814AddApplicationOutput: t.procedure
    .input(AddApplicationOutputRequestSchema)
    .output(AddApplicationOutputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
