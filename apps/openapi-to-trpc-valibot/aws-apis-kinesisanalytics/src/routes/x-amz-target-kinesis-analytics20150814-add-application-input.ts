import { initTRPC, TRPCError } from '@trpc/server'
import { AddApplicationInputRequestSchema, AddApplicationInputResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814AddApplicationInputRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814AddApplicationInput: t.procedure
    .input(AddApplicationInputRequestSchema)
    .output(AddApplicationInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
