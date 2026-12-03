import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetComputeAuthTokenInputSchema, GetComputeAuthTokenOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftGetComputeAuthTokenRouter = t.router({
  postXAmzTargetGameLiftGetComputeAuthToken: t.procedure
    .input(Schema.toStandardSchemaV1(GetComputeAuthTokenInputSchema))
    .output(Schema.toStandardSchemaV1(GetComputeAuthTokenOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
