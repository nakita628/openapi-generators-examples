import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRegistryInputSchema, CreateRegistryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateRegistryRouter = t.router({
  postXAmzTargetAWSGlueCreateRegistry: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRegistryInputSchema))
    .output(Schema.toStandardSchemaV1(CreateRegistryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
