import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRegistryInputSchema, DeleteRegistryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteRegistryRouter = t.router({
  postXAmzTargetAWSGlueDeleteRegistry: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRegistryInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteRegistryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
