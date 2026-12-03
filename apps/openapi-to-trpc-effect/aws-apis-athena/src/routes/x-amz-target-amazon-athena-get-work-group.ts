import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetWorkGroupInputSchema, GetWorkGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetWorkGroupRouter = t.router({
  postXAmzTargetAmazonAthenaGetWorkGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GetWorkGroupInputSchema))
    .output(Schema.toStandardSchemaV1(GetWorkGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
