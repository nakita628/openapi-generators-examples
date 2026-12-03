import { initTRPC, TRPCError } from '@trpc/server'
import { ListStreamsInputSchema, ListStreamsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDBStreams20120810ListStreamsRouter = t.router({
  postXAmzTargetDynamoDBStreams20120810ListStreams: t.procedure
    .input(ListStreamsInputSchema)
    .output(ListStreamsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
