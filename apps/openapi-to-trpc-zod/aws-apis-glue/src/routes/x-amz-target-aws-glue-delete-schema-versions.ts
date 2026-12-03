import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSchemaVersionsInputSchema, DeleteSchemaVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteSchemaVersionsRouter = t.router({
  postXAmzTargetAWSGlueDeleteSchemaVersions: t.procedure
    .input(DeleteSchemaVersionsInputSchema)
    .output(DeleteSchemaVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
