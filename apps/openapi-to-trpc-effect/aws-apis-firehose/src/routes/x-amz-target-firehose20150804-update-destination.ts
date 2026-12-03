import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDestinationInputSchema, UpdateDestinationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804UpdateDestinationRouter = t.router({
  postXAmzTargetFirehose20150804UpdateDestination: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDestinationInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateDestinationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
