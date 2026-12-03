import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTableRequestSchema, CreateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateTableRouter = t.router({
  postXAmzTargetAWSGlueCreateTable: t.procedure
    .input(CreateTableRequestSchema)
    .output(CreateTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
