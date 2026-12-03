import { initTRPC, TRPCError } from '@trpc/server'
import {
  KinesisStreamingDestinationInputSchema,
  KinesisStreamingDestinationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationRouter = t.router({
  postXAmzTargetDynamoDB20120810EnableKinesisStreamingDestination: t.procedure
    .input(KinesisStreamingDestinationInputSchema)
    .output(KinesisStreamingDestinationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
