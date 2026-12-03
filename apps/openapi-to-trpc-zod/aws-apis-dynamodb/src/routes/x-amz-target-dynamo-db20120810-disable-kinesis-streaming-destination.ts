import { initTRPC, TRPCError } from '@trpc/server'
import {
  KinesisStreamingDestinationInputSchema,
  KinesisStreamingDestinationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationRouter = t.router({
  postXAmzTargetDynamoDB20120810DisableKinesisStreamingDestination: t.procedure
    .input(KinesisStreamingDestinationInputSchema)
    .output(KinesisStreamingDestinationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
