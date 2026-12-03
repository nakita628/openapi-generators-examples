import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTimeToLiveInputSchema, UpdateTimeToLiveOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateTimeToLiveRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateTimeToLive: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTimeToLiveInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateTimeToLiveOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
