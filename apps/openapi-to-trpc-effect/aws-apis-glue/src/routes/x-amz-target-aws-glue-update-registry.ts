import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRegistryInputSchema, UpdateRegistryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateRegistryRouter = t.router({
  postXAmzTargetAWSGlueUpdateRegistry: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRegistryInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateRegistryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
