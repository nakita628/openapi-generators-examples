import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  KinesisStreamingDestinationInputSchema,
  KinesisStreamingDestinationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationRouter = t.router({
  postXAmzTargetDynamoDB20120810DisableKinesisStreamingDestination: t.procedure
    .input(Schema.toStandardSchemaV1(KinesisStreamingDestinationInputSchema))
    .output(Schema.toStandardSchemaV1(KinesisStreamingDestinationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
