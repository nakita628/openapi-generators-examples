import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTableInputSchema, DeleteTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DeleteTableRouter = t.router({
  postXAmzTargetDynamoDB20120810DeleteTable: t.procedure
    .input(DeleteTableInputSchema)
    .output(DeleteTableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
