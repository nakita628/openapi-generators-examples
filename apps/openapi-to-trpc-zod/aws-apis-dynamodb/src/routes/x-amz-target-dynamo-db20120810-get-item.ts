import { initTRPC, TRPCError } from '@trpc/server'
import { GetItemInputSchema, GetItemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810GetItemRouter = t.router({
  postXAmzTargetDynamoDB20120810GetItem: t.procedure
    .input(GetItemInputSchema)
    .output(GetItemOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
