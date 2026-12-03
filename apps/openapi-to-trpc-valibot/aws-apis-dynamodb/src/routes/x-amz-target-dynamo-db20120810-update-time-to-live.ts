import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTimeToLiveInputSchema, UpdateTimeToLiveOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateTimeToLiveRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateTimeToLive: t.procedure
    .input(UpdateTimeToLiveInputSchema)
    .output(UpdateTimeToLiveOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
