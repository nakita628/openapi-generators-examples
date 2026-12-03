import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AcceptMatchInputSchema, AcceptMatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftAcceptMatchRouter = t.router({
  postXAmzTargetGameLiftAcceptMatch: t.procedure
    .input(Schema.toStandardSchemaV1(AcceptMatchInputSchema))
    .output(Schema.toStandardSchemaV1(AcceptMatchOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
