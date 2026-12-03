import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListStreamsOutputSchema, StreamNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202ListStreamsRouter = t.router({
  postXAmzTargetKinesis20131202ListStreams: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          ExclusiveStartStreamName: v.intersect([
            StreamNameSchema,
            v.pipe(v.any(), v.description('The name of the stream to start the list with.')),
          ]),
        }),
      ),
    )
    .output(ListStreamsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
