import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateItemInputSchema, UpdateItemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateItemRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateItem: t.procedure
    .input(UpdateItemInputSchema)
    .output(UpdateItemOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
