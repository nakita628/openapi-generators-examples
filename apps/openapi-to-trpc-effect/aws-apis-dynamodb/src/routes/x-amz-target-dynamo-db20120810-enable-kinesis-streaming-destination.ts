import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  KinesisStreamingDestinationInputSchema,
  KinesisStreamingDestinationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationRouter = t.router({
  postXAmzTargetDynamoDB20120810EnableKinesisStreamingDestination: t.procedure
    .input(Schema.toStandardSchemaV1(KinesisStreamingDestinationInputSchema))
    .output(Schema.toStandardSchemaV1(KinesisStreamingDestinationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
