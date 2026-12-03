import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListStreamsInputSchema, ListStreamsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDBStreams20120810ListStreamsRouter = t.router({
  postXAmzTargetDynamoDBStreams20120810ListStreams: t.procedure
    .input(Schema.toStandardSchemaV1(ListStreamsInputSchema))
    .output(Schema.toStandardSchemaV1(ListStreamsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
