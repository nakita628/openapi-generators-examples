import { initTRPC, TRPCError } from '@trpc/server'
import { CreateContainerInputSchema, CreateContainerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901CreateContainerRouter = t.router({
  postXAmzTargetMediaStore20170901CreateContainer: t.procedure
    .input(CreateContainerInputSchema)
    .output(CreateContainerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
