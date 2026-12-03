import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListStreamsOutputSchema, StreamNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202ListStreamsRouter = t.router({
  postXAmzTargetKinesis20131202ListStreams: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ExclusiveStartStreamName: z
          .intersection(
            StreamNameSchema,
            z.any().meta({ description: 'The name of the stream to start the list with.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListStreamsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
