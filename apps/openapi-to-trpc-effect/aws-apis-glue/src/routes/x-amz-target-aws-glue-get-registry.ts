import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRegistryInputSchema, GetRegistryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetRegistryRouter = t.router({
  postXAmzTargetAWSGlueGetRegistry: t.procedure
    .input(Schema.toStandardSchemaV1(GetRegistryInputSchema))
    .output(Schema.toStandardSchemaV1(GetRegistryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
