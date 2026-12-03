import { initTRPC, TRPCError } from '@trpc/server'
import { SetVisibleToAllUsersInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceSetVisibleToAllUsersRouter = t.router({
  postXAmzTargetElasticMapReduceSetVisibleToAllUsers: t.procedure
    .input(SetVisibleToAllUsersInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
