import { initTRPC, TRPCError } from '@trpc/server'
import { CreateIndexRequestSchema, CreateIndexResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateIndexRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateIndex: t.procedure
    .input(CreateIndexRequestSchema)
    .output(CreateIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
