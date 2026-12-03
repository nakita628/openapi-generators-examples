import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateGlobalTableInputSchema, UpdateGlobalTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateGlobalTableRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateGlobalTable: t.procedure
    .input(UpdateGlobalTableInputSchema)
    .output(UpdateGlobalTableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
