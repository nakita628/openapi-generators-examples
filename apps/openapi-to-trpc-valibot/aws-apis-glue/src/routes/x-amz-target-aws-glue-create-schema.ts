import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSchemaInputSchema, CreateSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateSchemaRouter = t.router({
  postXAmzTargetAWSGlueCreateSchema: t.procedure
    .input(CreateSchemaInputSchema)
    .output(CreateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
