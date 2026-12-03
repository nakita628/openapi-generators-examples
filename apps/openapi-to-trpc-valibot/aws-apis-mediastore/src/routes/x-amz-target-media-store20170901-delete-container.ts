import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteContainerInputSchema, DeleteContainerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DeleteContainerRouter = t.router({
  postXAmzTargetMediaStore20170901DeleteContainer: t.procedure
    .input(DeleteContainerInputSchema)
    .output(DeleteContainerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
