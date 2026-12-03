import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetComputeAccessInputSchema, GetComputeAccessOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftGetComputeAccessRouter = t.router({
  postXAmzTargetGameLiftGetComputeAccess: t.procedure
    .input(Schema.toStandardSchemaV1(GetComputeAccessInputSchema))
    .output(Schema.toStandardSchemaV1(GetComputeAccessOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
