import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateShardCountInputSchema, UpdateShardCountOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202UpdateShardCountRouter = t.router({
  postXAmzTargetKinesis20131202UpdateShardCount: t.procedure
    .input(UpdateShardCountInputSchema)
    .output(UpdateShardCountOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
