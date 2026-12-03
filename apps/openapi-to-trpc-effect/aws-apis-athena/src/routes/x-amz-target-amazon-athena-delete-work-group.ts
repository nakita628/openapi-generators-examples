import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWorkGroupInputSchema, DeleteWorkGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeleteWorkGroupRouter = t.router({
  postXAmzTargetAmazonAthenaDeleteWorkGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWorkGroupInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteWorkGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
