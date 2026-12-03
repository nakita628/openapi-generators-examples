import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateWorkGroupInputSchema, UpdateWorkGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateWorkGroupRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateWorkGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWorkGroupInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateWorkGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
