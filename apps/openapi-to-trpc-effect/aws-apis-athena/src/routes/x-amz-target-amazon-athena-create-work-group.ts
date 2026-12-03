import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWorkGroupInputSchema, CreateWorkGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreateWorkGroupRouter = t.router({
  postXAmzTargetAmazonAthenaCreateWorkGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkGroupInputSchema))
    .output(Schema.toStandardSchemaV1(CreateWorkGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
