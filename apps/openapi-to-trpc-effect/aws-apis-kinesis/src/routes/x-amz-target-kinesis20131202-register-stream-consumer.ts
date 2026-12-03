import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterStreamConsumerInputSchema,
  RegisterStreamConsumerOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202RegisterStreamConsumerRouter = t.router({
  postXAmzTargetKinesis20131202RegisterStreamConsumer: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterStreamConsumerInputSchema))
    .output(Schema.toStandardSchemaV1(RegisterStreamConsumerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
